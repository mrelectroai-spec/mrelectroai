-- حسابات التطبيق: تسجيل، دخول برقم سرّي، لائحة تلفونات (بلا اسم)، وتذكرة التجربة
create table if not exists public.app_users(
  id uuid primary key default gen_random_uuid(),
  phone text not null unique, name text not null, pin text not null, vid text,
  fails int not null default 0, locked_until timestamptz,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(), last_seen timestamptz not null default now());
create index if not exists app_users_vid on public.app_users(vid);
create table if not exists public.app_sessions(
  h text primary key, uid uuid not null references public.app_users(id) on delete cascade,
  created_at timestamptz not null default now(), last_seen timestamptz not null default now());
create index if not exists app_sessions_uid on public.app_sessions(uid);
create table if not exists public.app_user_keys(
  uid uuid not null references public.app_users(id) on delete cascade, code text not null,
  at timestamptz not null default now(), primary key(uid,code));
-- التلفون لحالو: كود مشفّر + يوم. ما في ولا عمود بيربطو باسم أو رقم أو حساب (قانون Google Play)
create table if not exists public.app_phones(
  h text primary key, reg boolean not null default false, tri boolean not null default false, d date not null default current_date);
create table if not exists public.app_tickets(h text primary key, kind text not null, exp timestamptz not null);
alter table public.app_users enable row level security;
alter table public.app_sessions enable row level security;
alter table public.app_user_keys enable row level security;
alter table public.app_phones enable row level security;
alter table public.app_tickets enable row level security;
revoke all on public.app_users, public.app_sessions, public.app_user_keys, public.app_phones, public.app_tickets from anon, authenticated;
alter table public.sim_trials add column if not exists uid uuid;
create unique index if not exists sim_trials_uid on public.sim_trials(uid) where uid is not null;
insert into public.app_secrets(name,value) select 'PHONE_PEPPER', encode(extensions.gen_random_bytes(32),'hex')
 where not exists(select 1 from public.app_secrets where name='PHONE_PEPPER');

-- رقم موحّد: كود البلد + الرقم بلا صفر الأول. 03 و961 3 و+961 03 كلن نفس الرقم
create or replace function public.acc_norm(p_cc text, p_num text) returns text language plpgsql immutable set search_path to 'public' as $f$
declare c text := regexp_replace(coalesce(p_cc,''),'\D','','g'); r text := translate(coalesce(p_num,''),'٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹','01234567890123456789'); n text; intl boolean;
begin
  intl := trim(r) like '+%' or regexp_replace(r,'\D','','g') like '00%';
  n := regexp_replace(r,'\D','','g');
  if intl then
    n := regexp_replace(n,'^00','');
    if c <> '' and n like c||'%' then n := substr(n,length(c)+1); else
      select k into c from unnest(array['961','963','964','962','970','972','966','971','965','974','973','968','967','218','216','213','212','249','222','20','90','49','33','46','31','44','61','32','47','45','43','41','39','34','30','7','1']) k where n like k||'%' order by length(k) desc limit 1;
      if c is null then return case when length(n) between 8 and 15 then n end; end if;
      n := substr(n,length(c)+1);
    end if;
  elsif c <> '' and n not like '0%' and n like c||'%' and length(n)-length(c) >= 7 then n := substr(n,length(c)+1);
  end if;
  if c = '' then return null; end if;
  if c <> '39' then n := regexp_replace(n,'^0+',''); end if;
  if length(n) < 6 or length(c||n) > 15 or (c='961' and length(n) not in (7,8)) then return null; end if;
  return c||n;
end $f$;

create or replace function public.acc_h(p text) returns text language sql stable security definer set search_path to 'public','extensions' as
$f$ select encode(extensions.hmac(p,(select value from public.app_secrets where name='PHONE_PEPPER'),'sha256'),'hex') $f$;
create or replace function public.acc_ticket(p_kind text, p_ttl interval) returns text language plpgsql security definer set search_path to 'public','extensions' as $f$
declare t text := encode(extensions.gen_random_bytes(24),'hex');
begin delete from public.app_tickets where exp < now(); insert into public.app_tickets values(public.acc_h('t:'||t),p_kind,now()+p_ttl); return t; end $f$;
create or replace function public.acc_use(p_tk text, p_kind text) returns boolean language plpgsql security definer set search_path to 'public' as $f$
begin delete from public.app_tickets where h=public.acc_h('t:'||coalesce(p_tk,'')) and kind=p_kind and exp>now(); return found; end $f$;
create or replace function public.acc_uid(p_token text) returns uuid language sql stable security definer set search_path to 'public' as
$f$ select uid from public.app_sessions where h=public.acc_h('s:'||coalesce(p_token,'')) and length(coalesce(p_token,''))=64 $f$;
create or replace function public.acc_weak(p text) returns boolean language sql immutable as $f$ select p !~ '^\d{4}$' or p ~ '^(\d)\1{3}$' or p in ('1234','4321','0123') $f$;
-- الرقم السرّي صح؟ 5 غلطات: ربع ساعة. 10: يوم. 15: أنور بيصفّرو
create or replace function public.acc_pin_ok(p_id uuid, p_pin text) returns json language plpgsql security definer set search_path to 'public','extensions' as $f$
declare U public.app_users%rowtype; n int;
begin
  select * into U from public.app_users where id=p_id for update;
  if U.locked_until is not null and U.locked_until > now() then
    return json_build_object('ok',false,'code','locked','msg',case when U.fails>=15 then 'الحساب مقفل. تواصل مع أنور.' else 'محاولات كثيرة. حاول لاحقاً، أو تواصل مع أنور.' end); end if;
  if U.pin = extensions.crypt(coalesce(p_pin,''),U.pin) then update public.app_users set fails=0, locked_until=null, last_seen=now() where id=p_id; return json_build_object('ok',true); end if;
  n := U.fails+1;
  update public.app_users set fails=n, locked_until=case when n>=15 then now()+interval '10 years' when n=10 then now()+interval '1 day' when n=5 then now()+interval '15 minutes' end where id=p_id;
  return json_build_object('ok',false,'code','pin','msg','الرقم السرّي غير صحيح.');
end $f$;
create or replace function public.acc_out(p_id uuid, p_token text) returns json language sql stable security definer set search_path to 'public' as $f$
  select json_build_object('ok',true,'token',p_token,'name',U.name,'phone',U.phone,'vid',U.vid,'data',U.data,
    'keys',(select coalesce(json_agg(k.code order by k.at),'[]'::json) from public.app_user_keys k join public.licenses l on l.code=k.code where k.uid=U.id and l.active),
    'trial',(select json_build_object('sim',t.sim,'ends',t.ends_at) from public.sim_trials t where t.uid=U.id)) from public.app_users U where U.id=p_id $f$;
create or replace function public.acc_open(p_id uuid) returns json language plpgsql security definer set search_path to 'public','extensions' as $f$
declare t text := encode(extensions.gen_random_bytes(32),'hex');
begin
  insert into public.app_sessions(h,uid) values(public.acc_h('s:'||t),p_id);
  delete from public.app_sessions where uid=p_id and h not in (select h from public.app_sessions where uid=p_id order by last_seen desc, created_at desc limit 5);
  return public.acc_out(p_id,t); end $f$;

-- ===== يلّي بيناديها التطبيق =====
create or replace function public.acc_phone(p_h text) returns json language sql stable security definer set search_path to 'public' as $f$
  select json_build_object('ok',true,'reg',coalesce((select reg from public.app_phones where h=public.acc_h('p:'||p_h)),false),'tri',coalesce((select tri from public.app_phones where h=public.acc_h('p:'||p_h)),false)) where p_h ~ '^[0-9a-f]{64}$' $f$;
create or replace function public.acc_signup(p_name text, p_cc text, p_num text, p_pin text, p_vid text) returns json language plpgsql security definer set search_path to 'public','extensions' as $f$
declare n text := left(regexp_replace(trim(coalesce(p_name,'')),'\s+',' ','g'),60); ph text := public.acc_norm(p_cc,p_num); v text := left(nullif(trim(coalesce(p_vid,'')),''),60); i uuid; o jsonb;
begin
  if length(n)<2 then return json_build_object('ok',false,'code','name','msg','اكتب اسمك.'); end if;
  if ph is null then return json_build_object('ok',false,'code','phone','msg','الرقم غير صحيح. تأكّد من البلد والرقم.'); end if;
  if public.acc_weak(p_pin) then return json_build_object('ok',false,'code','weak','msg','اختر رقماً سرّياً أصعب، من 4 أرقام.'); end if;
  if exists(select 1 from public.app_users where phone=ph) then return json_build_object('ok',false,'code','exists','msg','هذا الرقم مسجّل من قبل. سجّل دخولك.'); end if;
  if (select count(*) from public.app_users where created_at>now()-interval '1 minute')>60 then return json_build_object('ok',false,'code','busy','msg','حاول بعد قليل.'); end if;
  if v is not null and exists(select 1 from public.app_users where vid=v) then v := gen_random_uuid()::text; end if;
  insert into public.app_users(phone,name,pin,vid) values(ph,n,extensions.crypt(p_pin,extensions.gen_salt('bf',8)),coalesce(v,gen_random_uuid()::text)) returning id into i;
  o := public.acc_open(i)::jsonb;
  return (o||jsonb_build_object('mk',public.acc_ticket('reg',interval '30 days')))::json;
exception when unique_violation then return json_build_object('ok',false,'code','exists','msg','هذا الرقم مسجّل من قبل. سجّل دخولك.');
end $f$;
create or replace function public.acc_login(p_cc text, p_num text, p_pin text) returns json language plpgsql security definer set search_path to 'public' as $f$
declare i uuid; r json; o jsonb;
begin
  select id into i from public.app_users where phone=public.acc_norm(p_cc,p_num);
  if i is null then return json_build_object('ok',false,'code','none','msg','هذا الرقم غير مسجّل. تأكّد منه، أو أنشئ حساباً جديداً.'); end if;
  r := public.acc_pin_ok(i,p_pin); if not (r->>'ok')::boolean then return r; end if;
  o := public.acc_open(i)::jsonb;
  return (o||jsonb_build_object('mk',public.acc_ticket('reg',interval '30 days')))::json;
end $f$;
create or replace function public.acc_session(p_token text) returns json language plpgsql security definer set search_path to 'public' as $f$
declare i uuid := public.acc_uid(p_token);
begin
  if i is null then return json_build_object('ok',false,'code','out'); end if;
  update public.app_sessions set last_seen=now() where h=public.acc_h('s:'||p_token); update public.app_users set last_seen=now() where id=i;
  return public.acc_out(i,p_token); end $f$;
create or replace function public.acc_mark(p_h text, p_tk text) returns json language plpgsql security definer set search_path to 'public' as $f$
begin
  if p_h !~ '^[0-9a-f]{64}$' or not public.acc_use(p_tk,'reg') then return json_build_object('ok',false); end if;
  insert into public.app_phones(h,reg) values(public.acc_h('p:'||p_h),true) on conflict(h) do update set reg=true;
  return json_build_object('ok',true); end $f$;
-- أول مرة عهالتلفون: تذكرة وحدة. المرة التانية: لأ
create or replace function public.acc_trial_ticket(p_h text) returns json language plpgsql security definer set search_path to 'public' as $f$
declare x text;
begin
  if p_h !~ '^[0-9a-f]{64}$' then return json_build_object('ok',false,'msg','تعذّر بدء التجربة.'); end if;
  insert into public.app_phones as a (h,tri) values(public.acc_h('p:'||p_h),true) on conflict(h) do update set tri=true where not a.tri returning a.h into x;
  if x is null then return json_build_object('ok',false,'used',true,'msg','أُخذت التجربة على هذا الهاتف من قبل.'); end if;
  return json_build_object('ok',true,'tk',public.acc_ticket('tri',interval '7 days')); end $f$;
create or replace function public.acc_save(p_token text, p_data jsonb) returns json language plpgsql security definer set search_path to 'public' as $f$
declare i uuid := public.acc_uid(p_token);
begin
  if i is null then return json_build_object('ok',false,'code','out'); end if;
  if jsonb_typeof(p_data)<>'object' or length(p_data::text)>400000 then return json_build_object('ok',false,'code','big'); end if;
  update public.app_users set data=p_data, last_seen=now() where id=i; return json_build_object('ok',true); end $f$;
create or replace function public.acc_name(p_token text, p_name text) returns json language plpgsql security definer set search_path to 'public' as $f$
declare i uuid := public.acc_uid(p_token); n text := left(regexp_replace(trim(coalesce(p_name,'')),'\s+',' ','g'),60);
begin if i is null then return json_build_object('ok',false,'code','out'); end if; if length(n)<2 then return json_build_object('ok',false,'msg','اكتب اسمك.'); end if;
  update public.app_users set name=n where id=i; return json_build_object('ok',true,'name',n); end $f$;
create or replace function public.acc_key(p_token text, p_code text) returns json language plpgsql security definer set search_path to 'public' as $f$
declare i uuid := public.acc_uid(p_token); c text := upper(trim(coalesce(p_code,'')));
begin
  if i is null then return json_build_object('ok',false,'code','out'); end if;
  if not exists(select 1 from public.licenses where code=c and active) then return json_build_object('ok',false); end if;
  insert into public.app_user_keys(uid,code) values(i,c) on conflict do nothing; return json_build_object('ok',true); end $f$;
create or replace function public.acc_pin(p_token text, p_old text, p_new text) returns json language plpgsql security definer set search_path to 'public','extensions' as $f$
declare i uuid := public.acc_uid(p_token); r json;
begin
  if i is null then return json_build_object('ok',false,'code','out'); end if;
  if public.acc_weak(p_new) then return json_build_object('ok',false,'code','weak','msg','اختر رقماً سرّياً أصعب، من 4 أرقام.'); end if;
  r := public.acc_pin_ok(i,p_old); if not (r->>'ok')::boolean then return r; end if;
  update public.app_users set pin=extensions.crypt(p_new,extensions.gen_salt('bf',8)) where id=i;
  delete from public.app_sessions where uid=i and h<>public.acc_h('s:'||p_token); return json_build_object('ok',true); end $f$;
create or replace function public.acc_logout(p_token text) returns json language sql security definer set search_path to 'public' as $f$
  with d as (delete from public.app_sessions where h=public.acc_h('s:'||coalesce(p_token,'')) returning 1) select json_build_object('ok',true) $f$;
-- حذف الحساب: الاسم والرقم والنتائج كلن. بيضلّ بس سجلّ الشراء، ورقم مشفّر بلا اسم لحتى ما تنعاد التجربة
create or replace function public.acc_wipe(p_id uuid) returns void language plpgsql security definer set search_path to 'public' as $f$
declare U public.app_users%rowtype; t text;
begin
  select * into U from public.app_users where id=p_id; if not found then return; end if;
  update public.sim_trials set name='', phone='x'||left(public.acc_h('n:'||U.phone),30), inst='x'||id, uid=null where uid=p_id;
  delete from public.sim_results where code in (select code from public.app_user_keys where uid=p_id);
  if U.vid is not null then
    delete from public.course_results where client_id in (select client_id from public.students where vid=U.vid);
    foreach t in array array['job_applies','lab_resets','lab_progress','course_unlocks','path_approvals','verified_people','certificates','call_bookings','buy_requests','cv_profiles','ai_chats','sample_leads','site_leads','page_views','students'] loop
      execute format('delete from public.%I where vid=$1',t) using U.vid; end loop;
  end if;
  delete from public.app_users where id=p_id; end $f$;
create or replace function public.acc_delete(p_token text, p_pin text) returns json language plpgsql security definer set search_path to 'public' as $f$
declare i uuid := public.acc_uid(p_token); r json;
begin
  if i is null then return json_build_object('ok',false,'code','out'); end if;
  r := public.acc_pin_ok(i,p_pin); if not (r->>'ok')::boolean then return r; end if;
  perform public.acc_wipe(i); return json_build_object('ok',true); end $f$;

-- ===== أنور =====
create or replace function public.acc_admin(p_op text, p_id uuid default null, p_name text default null, p_cc text default null, p_num text default null) returns json language plpgsql security definer set search_path to 'public','extensions' as $f$
declare pn text; ph text; i uuid;
begin
  if public.is_site_admin() is not true then return json_build_object('ok',false,'msg','للمشرف فقط'); end if;
  if p_op='list' then return (select json_build_object('ok',true,'n',(select count(*) from public.app_users),'list',coalesce(json_agg(x),'[]'::json)) from (
    select U.id,U.name,U.phone,U.created_at,U.last_seen,(U.locked_until>now()) locked,(select json_build_object('sim',t.sim,'ends',t.ends_at) from public.sim_trials t where t.uid=U.id) trial,(select count(*) from public.app_user_keys k where k.uid=U.id) keys
    from public.app_users U where coalesce(p_name,'')='' or U.name ilike '%'||p_name||'%' or U.phone like '%'||coalesce(nullif(regexp_replace(p_name,'\D','','g'),''),'#')||'%' order by U.last_seen desc limit 300) x); end if;
  loop pn := lpad((('x'||encode(extensions.gen_random_bytes(3),'hex'))::bit(24)::int % 10000)::text,4,'0'); exit when not public.acc_weak(pn); end loop;
  if p_op='reset' then update public.app_users set pin=extensions.crypt(pn,extensions.gen_salt('bf',8)), fails=0, locked_until=null where id=p_id returning phone into ph;
    if ph is null then return json_build_object('ok',false,'msg','الحساب غير موجود'); end if;
    delete from public.app_sessions where uid=p_id; return json_build_object('ok',true,'pin',pn,'phone',ph); end if;
  if p_op='new' then ph := public.acc_norm(p_cc,p_num); if ph is null or length(trim(coalesce(p_name,'')))<2 then return json_build_object('ok',false,'msg','اكتب الاسم والرقم كاملاً'); end if;
    if exists(select 1 from public.app_users where phone=ph) then return json_build_object('ok',false,'msg','هذا الرقم مسجّل من قبل'); end if;
    insert into public.app_users(phone,name,pin,vid) values(ph,left(trim(p_name),60),extensions.crypt(pn,extensions.gen_salt('bf',8)),gen_random_uuid()::text) returning id into i;
    return json_build_object('ok',true,'pin',pn,'phone',ph,'id',i); end if;
  if p_op='delete' then perform public.acc_wipe(p_id); return json_build_object('ok',true); end if;
  return json_build_object('ok',false); end $f$;

-- ===== التجربة: بحساب، محاكي واحد، مرة وحدة لكل حساب ورقم وتلفون =====
create or replace function public.sim_trial2(p_token text, p_sim text, p_app boolean, p_tk text) returns json language plpgsql security definer set search_path to 'public' as $f$
declare U public.app_users%rowtype; T public.sim_trials%rowtype; v_sec text; nm text;
begin
  if not public.sim_known(p_sim) then return json_build_object('ok',false,'msg','تعذّر بدء التجربة.'); end if;
  select * into U from public.app_users where id=public.acc_uid(p_token);
  if not found then return json_build_object('ok',false,'code','out','msg','سجّل دخولك أولاً.'); end if;
  select * into T from public.sim_trials where uid=U.id;
  if not found then
    select * into T from public.sim_trials where uid is null and (phone=U.phone or phone='x'||left(public.acc_h('n:'||U.phone),30) or (phone ~ '^\d{7,}$' and right(phone,7)=right(U.phone,7))) limit 1;
    if found and T.phone like 'x%' then return json_build_object('ok',false,'used',true,'sim',T.sim,'msg','أُخذت التجربة بهذا الرقم من قبل.'); end if;
    if found then update public.sim_trials set uid=U.id where id=T.id; end if;
  end if;
  if T.id is not null then
    if T.sim=p_sim and T.ends_at>now() then return json_build_object('ok',true,'tier',1,'trial',true,'name',U.name,'ends',T.ends_at); end if;
    return json_build_object('ok',false,'used',true,'sim',T.sim,'msg',case when T.ends_at>now() then 'تجربتك تعمل على محاكٍ آخر. التجربة لمحاكٍ واحد فقط.' else 'انتهت تجربتك. التجربة لمرة واحدة فقط.' end);
  end if;
  if coalesce(p_app,false) and not public.acc_use(p_tk,'tri') then return json_build_object('ok',false,'code','tk','msg','أُخذت التجربة على هذا الهاتف من قبل.'); end if;
  insert into public.sim_trials(inst,phone,name,sim,ends_at,uid) values('u:'||U.id,U.phone,U.name,p_sim,now()+interval '24 hours',U.id) returning * into T;
  nm := case p_sim when 'sim_deye' then 'Deye 125 kW' when 'sim_deye5' then 'Deye 5 kW' when 'sim_deye110' then 'Deye On-Grid' when 'sim_fel' then 'Felicity' when 'sim_gro' then 'Growatt' when 'sim_vol' then 'Voltronic' when 'sim_must' then 'MUST' when 'sim_sum' then 'Sumry' when 'sim_par' then 'Parallel' when 'sim_bat' then 'البطاريات' else 'الزراعي' end;
  begin
    select value into v_sec from public.app_secrets where name='PUSH_INTERNAL';
    perform net.http_post(url:='https://utjpvjnhffapbwpbkkuc.supabase.co/functions/v1/mea-push', headers:=jsonb_build_object('Content-Type','application/json','x-mea-internal',v_sec),
      body:=jsonb_build_object('topic','teacher','id','simtrial-'||T.id,'title','🎛️ '||U.name||' بلّش تجربة محاكي '||nm,'body','📱 '||U.phone||' · 24 ساعة','url','https://mrelectroai-spec.github.io/mrelectroai/app/'));
  exception when others then null; end;
  return json_build_object('ok',true,'tier',1,'trial',true,'name',U.name,'ends',T.ends_at);
exception when unique_violation then return json_build_object('ok',false,'used',true,'msg','التجربة لمرة واحدة فقط.');
end $f$;

do $g$ declare f text; begin
  foreach f in array array['acc_h(text)','acc_ticket(text,interval)','acc_use(text,text)','acc_uid(text)','acc_pin_ok(uuid,text)','acc_out(uuid,text)','acc_open(uuid)','acc_wipe(uuid)','sim_trial2(text,text,boolean,text)'] loop
    execute 'revoke all on function public.'||f||' from public, anon, authenticated'; execute 'grant execute on function public.'||f||' to service_role'; end loop;
  foreach f in array array['acc_phone(text)','acc_signup(text,text,text,text,text)','acc_login(text,text,text)','acc_session(text)','acc_mark(text,text)','acc_trial_ticket(text)','acc_save(text,jsonb)','acc_name(text,text)','acc_key(text,text)','acc_pin(text,text,text)','acc_logout(text)','acc_delete(text,text)','acc_admin(text,uuid,text,text,text)'] loop
    execute 'revoke all on function public.'||f||' from public'; execute 'grant execute on function public.'||f||' to anon, authenticated, service_role'; end loop;
end $g$;
