-- طلبات الكتب والمحاكيات توصل للأستاذ رسالة على واتساب (عبر CallMeBot).
-- الرقم والمفتاح بـ app_secrets (WA_PHONE و WA_KEY)، بيحطّهن الأستاذ من قائمته، وما حدا غيره بيقدر يقراهن.

create or replace function public.wa_notify(p_text text) returns bigint
language plpgsql security definer set search_path to 'public' as $$
declare ph text; k text; rid bigint;
begin
  select value into ph from app_secrets where name='WA_PHONE';
  select value into k from app_secrets where name='WA_KEY';
  if coalesce(ph,'')='' or coalesce(k,'')='' then return null; end if;
  select net.http_get(url:='https://api.callmebot.com/whatsapp.php',
    params:=jsonb_build_object('phone',ph,'text',left(coalesce(p_text,''),900),'apikey',k),
    timeout_milliseconds:=20000) into rid;
  return rid;
exception when others then return null;
end $$;
revoke all on function public.wa_notify(text) from public, anon, authenticated;

-- حالة الإشعارات (للأستاذ فقط): مفعّلة؟ وآخر أرقام الهاتف
create or replace function public.wa_notify_status() returns json
language plpgsql stable security definer set search_path to 'public' as $$
declare ph text; k text;
begin
  if not public.is_site_admin() then return json_build_object('ok',false,'msg','يجب تسجيل الدخول كمسؤول'); end if;
  select value into ph from app_secrets where name='WA_PHONE';
  select value into k from app_secrets where name='WA_KEY';
  return json_build_object('ok',true,'on',coalesce(ph,'')<>'' and coalesce(k,'')<>'','phone',case when coalesce(ph,'')='' then '' else '…'||right(ph,4) end);
end $$;

-- حفظ الرقم والمفتاح. مفتاح فاضي = خلّي القديم. p_off = إيقاف ومسح.
create or replace function public.wa_notify_set(p_phone text, p_key text, p_off boolean default false) returns json
language plpgsql security definer set search_path to 'public' as $$
declare d text := regexp_replace(coalesce(p_phone,''),'\D','','g'); k text := trim(coalesce(p_key,''));
begin
  if not public.is_site_admin() then return json_build_object('ok',false,'msg','يجب تسجيل الدخول كمسؤول'); end if;
  if p_off then delete from app_secrets where name in ('WA_PHONE','WA_KEY'); return public.wa_notify_status(); end if;
  d := regexp_replace(d,'^00','');
  if length(d)<8 or length(d)>15 then return json_build_object('ok',false,'msg','اكتب رقمك مع رمز الدولة، مثل +961…'); end if;
  if k<>'' and (length(k)<4 or length(k)>40 or k !~ '^[A-Za-z0-9_-]+$') then return json_build_object('ok',false,'msg','المفتاح غير صحيح. انسخه كما وصلك من البوت.'); end if;
  if k='' and not exists(select 1 from app_secrets where name='WA_KEY') then return json_build_object('ok',false,'msg','الصق المفتاح الذي وصلك من البوت.'); end if;
  insert into app_secrets(name,value) values('WA_PHONE','+'||d) on conflict(name) do update set value=excluded.value;
  if k<>'' then insert into app_secrets(name,value) values('WA_KEY',k) on conflict(name) do update set value=excluded.value; end if;
  return public.wa_notify_status();
end $$;

-- رسالة تجربة، ثم فحص ردّ CallMeBot برقم الطلب
create or replace function public.wa_notify_test() returns json
language plpgsql security definer set search_path to 'public' as $$
declare rid bigint;
begin
  if not public.is_site_admin() then return json_build_object('ok',false,'msg','يجب تسجيل الدخول كمسؤول'); end if;
  rid := public.wa_notify('✅ تجربة من MrElectroAI: طلبات الكتب والمحاكيات صارت توصلك هون على واتساب.');
  if rid is null then return json_build_object('ok',false,'msg','احفظ الرقم والمفتاح أولاً.'); end if;
  return json_build_object('ok',true,'id',rid);
end $$;

create or replace function public.wa_notify_check(p_id bigint) returns json
language plpgsql stable security definer set search_path to 'public', 'net' as $$
declare r record;
begin
  if not public.is_site_admin() then return json_build_object('ok',false,'msg','يجب تسجيل الدخول كمسؤول'); end if;
  select status_code, left(regexp_replace(coalesce(content,''),'<[^>]*>',' ','g'),300) c, error_msg into r from net._http_response where id=p_id;
  if not found then return json_build_object('ok',true,'wait',true); end if;
  return json_build_object('ok',true,'code',r.status_code,'text',trim(regexp_replace(r.c,'\s+',' ','g')),'err',r.error_msg);
end $$;

revoke all on function public.wa_notify_status() from public, anon;
revoke all on function public.wa_notify_set(text,text,boolean) from public, anon;
revoke all on function public.wa_notify_test() from public, anon;
revoke all on function public.wa_notify_check(bigint) from public, anon;
grant execute on function public.wa_notify_status() to authenticated;
grant execute on function public.wa_notify_set(text,text,boolean) to authenticated;
grant execute on function public.wa_notify_test() to authenticated;
grant execute on function public.wa_notify_check(bigint) to authenticated;

-- طلب كتاب أو مفتاح محاكي: نفس الإشعار القديم + رسالة واتساب للأستاذ
CREATE OR REPLACE FUNCTION public.buy_request(p_name text, p_phone text, p_vid text, p_book text)
 RETURNS json
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v_id bigint; v_sec text; bn text; bk text; kd text; ttl text;
begin
 p_name:=left(trim(coalesce(p_name,'')),60); p_phone:=left(trim(coalesce(p_phone,'')),30); p_vid:=left(coalesce(p_vid,''),80); p_book:=left(coalesce(p_book,''),20);
 if length(p_name)<2 or length(regexp_replace(p_phone,'\D','','g'))<7 then return json_build_object('ok',false,'msg','اكتب اسمك ورقم هاتفك'); end if;
 select id into v_id from buy_requests where sent_at is null and created_at>now()-interval '6 hours'
   and (vid=p_vid and p_vid<>'' or regexp_replace(phone,'\D','','g')=regexp_replace(p_phone,'\D','','g')) and book=p_book limit 1;
 if v_id is not null then return json_build_object('ok',true,'id',v_id,'again',true); end if;
 if (select count(*) from buy_requests where created_at>now()-interval '1 minute')>20 then return json_build_object('ok',false,'msg','حاول بعد قليل'); end if;
 bk:=split_part(p_book,':',1); kd:=split_part(p_book,':',2);
 if bk like 'sim\_%' and not public.sim_known(bk) then return json_build_object('ok',false,'msg','محاكي غير معروف'); end if;
 insert into buy_requests(name,phone,vid,book) values(p_name,p_phone,p_vid,p_book) returning id into v_id;
 bn:=case bk when 'course' then 'كتاب الكهرباء 📘' when 'classic' then 'كتاب Classic Control 📗' when 'solar' then 'كتاب الطاقة الشمسية 📙' when 'all' then 'الكتب الثلاثة 🎁'
  when 'sim_deye' then 'محاكي Deye 125 kW' when 'sim_deye5' then 'محاكي Deye 5 kW' when 'sim_deye110' then 'محاكي Deye On-Grid' when 'sim_fel' then 'محاكي Felicity' when 'sim_gro' then 'محاكي Growatt' when 'sim_grog' then 'محاكي Growatt On-Grid' when 'sim_sof' then 'محاكي Sofar HYD-T1' when 'sim_sls' then 'محاكي Solis S6' when 'sim_hua' then 'محاكي Huawei SUN2000' when 'sim_sgw' then 'محاكي Sungrow' when 'sim_gdw' then 'محاكي GoodWe' when 'sim_deye16' then 'محاكي Deye 12-18 kW' when 'sim_deye3p' then 'محاكي Deye 3 فاز' when 'sim_sofh' then 'محاكي Sofar المنزلي' when 'sim_vol' then 'محاكي Voltronic' when 'sim_must' then 'محاكي MUST' when 'sim_sum' then 'محاكي Sumry' when 'sim_par' then 'محاكي Parallel' when 'sim_bat' then 'محاكي البطاريات' when 'sim_dgl' then 'محاكي الـWi-Fi Dongle' when 'sim_agri' then 'محاكي الإنفرترات الزراعية' else 'كتاب' end;
 ttl:=case when bk like 'sim\_%' then '🔑 '||p_name||' يطلب مفتاح '||bn when kd='paper' then '📕 '||p_name||' يطلب '||bn||' مطبوعًا' when kd='ask' then '💬 '||p_name||' لديه سؤال عن '||bn else '🛒 '||p_name||' يطلب '||bn end;
 select value into v_sec from app_secrets where name='PUSH_INTERNAL';
 perform net.http_post(url:='https://utjpvjnhffapbwpbkkuc.supabase.co/functions/v1/mea-push',
  headers:=jsonb_build_object('Content-Type','application/json','x-mea-internal',v_sec),
  body:=jsonb_build_object('topic','teacher','id','buy-'||v_id,'title',ttl,'body','📱 '||p_phone||' · اضغط لإرسال الرسالة عبر واتساب','url','https://mrelectroai-spec.github.io/mrelectroai/app/#buy='||v_id));
 perform public.wa_notify(ttl||E'\n📱 '||p_phone||E'\n\nللرد عليه برسالة جاهزة:\nhttps://mrelectroai-spec.github.io/mrelectroai/app/#buy='||v_id);
 return json_build_object('ok',true,'id',v_id);
end $function$;

-- طالب خلّص كتاب وبينطر موافقتك: كمان رسالة واتساب
CREATE OR REPLACE FUNCTION public.path_request(p_vid text, p_book text, p_name text, p_phone text)
 RETURNS json
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v_id bigint; v_sec text; bn text; st text;
begin
 if length(coalesce(p_vid,''))<6 or p_book not in ('course','classic','solar','knx') then return json_build_object('ok',false); end if;
 select id,status into v_id,st from path_approvals where vid=p_vid and book=p_book;
 if st='approved' then return json_build_object('ok',true,'approved',true); end if;
 if v_id is null then insert into path_approvals(vid,book,name,phone) values(p_vid,p_book,left(p_name,80),left(p_phone,30)) returning id into v_id;
 else update path_approvals set requested_at=now(), name=coalesce(nullif(left(p_name,80),''),name), phone=coalesce(nullif(left(p_phone,30),''),phone) where id=v_id and requested_at<now()-interval '10 minutes'; if not found then return json_build_object('ok',true,'again',true); end if; end if;
 bn:=case p_book when 'course' then 'الكتاب الأول ⚡' when 'classic' then 'كتاب Classic Control ⚙️' when 'solar' then 'كتاب الطاقة الشمسية ☀️' else 'كتاب KNX 🏠' end;
 select value into v_sec from app_secrets where name='PUSH_INTERNAL';
 perform net.http_post(url:='https://utjpvjnhffapbwpbkkuc.supabase.co/functions/v1/mea-push',
  headers:=jsonb_build_object('Content-Type','application/json','x-mea-internal',v_sec),
  body:=jsonb_build_object('topic','teacher','id','appr-'||v_id,'title','🎓 '||coalesce(nullif(p_name,''),'طالب')||' أنهى '||bn,'body','ينتظر موافقتك للانتقال إلى الكتاب التالي · اضغط للعرض','url','https://mrelectroai-spec.github.io/mrelectroai/app/#st='||p_vid));
 perform public.wa_notify('🎓 '||coalesce(nullif(p_name,''),'طالب')||' أنهى '||bn||' وينتظر موافقتك'||case when coalesce(p_phone,'')<>'' then E'\n📱 '||left(p_phone,30) else '' end||E'\n\nhttps://mrelectroai-spec.github.io/mrelectroai/app/#st='||p_vid);
 return json_build_object('ok',true);
end $function$;
