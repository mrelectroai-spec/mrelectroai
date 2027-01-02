-- رسايل بوت الواتساب (CallMeBot)، الوضع النهائي يلّي شغّال عالسيرفر:
--  • طلبات الشراء فوراً، رسالة وحدة لكل زبون (الرد الجاهز وآخرو «باسم صاحب الرقم …»).
--  • يلّي خلصت تجربتهم: لايحة الساعة 10 و17 بتوقيت بيروت.
--  • طلبات المحاكيات الجديدة (sim_requests): الساعة 12 ظهراً، كل طلب لحالو.
--  • دقيقة بين كل رسالة والتانية، لأن البوت بيلزق الرسايل يلّي بتوصلو سوا.
-- انتبه: البوت بيرفض (403) الرقم بصيغة «📱 +رقم» لحالو، وبيقبلو جوّا جملة. لا تشيل كلمة «صاحب الرقم» من wa_phone.
-- وكل الرسايل لازم تمرق بـ wa_notify (بتحط بالدور)، مش net.http_get مباشرة.
create table if not exists public.wa_queue(id bigint generated always as identity primary key, txt text not null, created_at timestamptz not null default now(), sent_at timestamptz, rid bigint, retry boolean not null default false);
alter table public.wa_queue enable row level security;
revoke all on public.wa_queue from public, anon, authenticated;
alter table public.sim_requests add column if not exists wa_at timestamptz;

create or replace function public.wa_phone(p text) returns text language sql immutable as $$
 select 'صاحب الرقم '||case when d ~ '^[1-9][0-9]{9,14}$' then '+'||d else trim(coalesce(p,'')) end from (select regexp_replace(coalesce(p,''),'\D','','g') d) s $$;

create or replace function public.wa_drain() returns bigint language plpgsql security definer set search_path to 'public' as $$
declare ph text; k text; q wa_queue%rowtype; r bigint;
begin
  perform pg_advisory_xact_lock(778812);
  select value into ph from app_secrets where name='WA_PHONE';
  select value into k from app_secrets where name='WA_KEY';
  if coalesce(ph,'')='' or coalesce(k,'')='' then return null; end if;
  -- إذا البوت رفض رسالة، منعيدها مرة وحدة بلا أرقام تلفون
  update wa_queue w set sent_at=null, rid=null, retry=true, txt=regexp_replace(w.txt,'\+?[0-9]{8,15}','(بالتطبيق)','g')
    from net._http_response h where h.id=w.rid and h.status_code=403 and not w.retry and w.sent_at>now()-interval '1 hour';
  if exists(select 1 from wa_queue where sent_at>clock_timestamp()-interval '55 seconds') then return 0; end if;
  select * into q from wa_queue where sent_at is null order by id limit 1;
  if not found then return 0; end if;
  select net.http_get(url:='https://api.callmebot.com/whatsapp.php', params:=jsonb_build_object('phone',ph,'text',q.txt,'apikey',k), timeout_milliseconds:=20000) into r;
  update wa_queue set sent_at=clock_timestamp(), rid=r where id=q.id;
  delete from wa_queue where sent_at<now()-interval '2 days';
  return r;
end $$;

create or replace function public.wa_notify(p_text text) returns bigint language plpgsql security definer set search_path to 'public' as $$
begin
  if (select count(*) from app_secrets where name in ('WA_PHONE','WA_KEY') and coalesce(value,'')<>'')<2 then return null; end if;
  insert into wa_queue(txt) values(left(coalesce(p_text,''),900));
  return public.wa_drain();
exception when others then return null;
end $$;

create or replace function public.wa_trial_ends() returns void language plpgsql security definer set search_path to 'public' as $$
declare t record; nm text; ph text; d text; lic boolean; lt timestamp := now() at time zone 'Asia/Beirut'; slot text; n int := 0; ln text; cur text := '⏰ خلصت تجربتهم:';
begin
  slot := case when lt::time>=time '17:00' then '17' when lt::time>=time '10:00' then '10' end;
  if slot is null then return; end if;
  insert into wa_log(k) values('trials:'||lt::date||':'||slot) on conflict do nothing;
  if not found then return; end if;
  for t in with u as (update sim_trials set end_notified=now() where end_notified is null and ends_at<=now() returning *) select * from u order by ends_at loop
    select coalesce(nullif(u.name,''),t.name), coalesce(nullif(u.phone,''),t.phone) into nm, ph from (select 1) x left join app_users u on u.id=t.uid;
    if coalesce(ph,'') like 'x%' then ph:=''; end if;
    d := regexp_replace(coalesce(ph,''),'\D','','g');
    select exists(select 1 from licenses l where l.active and length(d)>=7 and right(regexp_replace(coalesce(l.phone,''),'\D','','g'),8)=right(d,8) and public.sim_token(l.tools,t.sim) is not null) into lic;
    if lic then continue; end if;
    n := n+1;
    ln := n||'. '||left(coalesce(nullif(trim(nm),''),'بلا اسم'),28)||E'\n'||public.sim_label(t.sim)||case when coalesce(ph,'')<>'' then '، '||public.wa_phone(ph) else '' end;
    if length(cur)+2+length(ln)>840 then perform public.wa_notify(cur); cur := ln; else cur := cur||E'\n\n'||ln; end if;
  end loop;
  if n>0 then perform public.wa_notify(cur); end if;
end $$;

create or replace function public.wa_sim_daily() returns void language plpgsql security definer set search_path to 'public' as $$
declare r record; lt timestamp := now() at time zone 'Asia/Beirut';
begin
  if lt::time < time '12:00' then return; end if;
  insert into wa_log(k) values('simreq:'||lt::date) on conflict do nothing;
  if not found then return; end if;
  for r in with u as (update sim_requests set wa_at=now() where wa_at is null returning *) select * from u order by id loop
    perform public.wa_notify('📸 طلب محاكي جديد رقم '||r.no||E'\n'||r.name||' يطلب محاكي: '||coalesce(nullif(r.model,''),'(ما انقرأ الموديل)')
      ||E'\n📱 '||public.wa_phone(r.phone)||E'\n\nالصورة:\nhttps://mrelectroai-spec.github.io/mrelectroai/app/#sreq='||r.id);
  end loop;
end $$;

create or replace function public.wa_tick() returns void language plpgsql security definer set search_path to 'public' as $$
begin
  begin perform public.wa_trial_ends(); exception when others then null; end;
  begin perform public.wa_sim_daily(); exception when others then null; end;
  perform public.wa_drain();
end $$;
revoke all on function public.wa_drain(), public.wa_notify(text), public.wa_trial_ends(), public.wa_sim_daily(), public.wa_tick() from public, anon, authenticated;

CREATE OR REPLACE FUNCTION public.buy_request(p_name text, p_phone text, p_vid text, p_book text)
 RETURNS json
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v_id bigint; v_sec text; bn text; bk text; kd text; ttl text; v_no int;
begin
 p_name:=left(trim(coalesce(p_name,'')),60); p_phone:=left(trim(coalesce(p_phone,'')),30); p_vid:=left(coalesce(p_vid,''),80); p_book:=left(coalesce(p_book,''),20);
 if length(p_name)<2 or length(regexp_replace(p_phone,'\D','','g'))<7 then return json_build_object('ok',false,'msg','اكتب اسمك ورقم هاتفك'); end if;
 select id into v_id from buy_requests where sent_at is null and created_at>now()-interval '6 hours'
   and (vid=p_vid and p_vid<>'' or regexp_replace(phone,'\D','','g')=regexp_replace(p_phone,'\D','','g')) and book=p_book limit 1;
 if v_id is not null then return json_build_object('ok',true,'id',v_id,'again',true); end if;
 if (select count(*) from buy_requests where created_at>now()-interval '1 minute')>20 then return json_build_object('ok',false,'msg','حاول بعد قليل'); end if;
 bk:=split_part(p_book,':',1); kd:=split_part(p_book,':',2);
 if bk like 'sim\_%' and not public.sim_known(bk) then return json_build_object('ok',false,'msg','محاكي غير معروف'); end if;
 insert into buy_requests(name,phone,vid,book,no) values(p_name,p_phone,p_vid,p_book,nextval('public.buy_no_seq')) returning id,no into v_id,v_no;
 bn:=case bk when 'course' then 'كتاب الكهرباء 📘' when 'classic' then 'كتاب Classic Control 📗' when 'solar' then 'كتاب الطاقة الشمسية 📙' when 'all' then 'الكتب الثلاثة 🎁'
  when 'sim_deye' then 'محاكي Deye 125 kW' when 'sim_deye5' then 'محاكي Deye 5 kW' when 'sim_deye110' then 'محاكي Deye On-Grid' when 'sim_fel' then 'محاكي Felicity' when 'sim_gro' then 'محاكي Growatt' when 'sim_grog' then 'محاكي Growatt On-Grid' when 'sim_sof' then 'محاكي Sofar HYD-T1' when 'sim_sls' then 'محاكي Solis S6' when 'sim_hua' then 'محاكي Huawei SUN2000' when 'sim_sgw' then 'محاكي Sungrow' when 'sim_gdw' then 'محاكي GoodWe' when 'sim_deye16' then 'محاكي Deye 12-18 kW' when 'sim_deye3p' then 'محاكي Deye 3 فاز' when 'sim_sofh' then 'محاكي Sofar المنزلي' when 'sim_vol' then 'محاكي Voltronic' when 'sim_must' then 'محاكي MUST' when 'sim_sum' then 'محاكي Sumry' when 'sim_par' then 'محاكي Parallel' when 'sim_bat' then 'محاكي البطاريات' when 'sim_dgl' then 'محاكي الـWi-Fi Dongle' when 'sim_agri' then 'محاكي الإنفرترات الزراعية' else 'كتاب' end;
 ttl:=case when bk like 'sim\_%' then '🔑 '||p_name||' يطلب مفتاح '||bn when kd='paper' then '📕 '||p_name||' يطلب '||bn||' مطبوعًا' when kd='ask' then '💬 '||p_name||' لديه سؤال عن '||bn else '🛒 '||p_name||' يطلب '||bn end;
 select value into v_sec from app_secrets where name='PUSH_INTERNAL';
 perform net.http_post(url:='https://utjpvjnhffapbwpbkkuc.supabase.co/functions/v1/mea-push',
  headers:=jsonb_build_object('Content-Type','application/json','x-mea-internal',v_sec),
  body:=jsonb_build_object('topic','teacher','id','buy-'||v_id,'title',ttl,'body','📱 '||p_phone||' · اضغط لإرسال الرسالة عبر واتساب','url','https://mrelectroai-spec.github.io/mrelectroai/app/#buy='||v_id));
 perform public.wa_notify(public.wa_reply_text(p_name,p_book)||E'\n\n🧾 رقم طلبك: '||v_no||'، باسم '||public.wa_phone(p_phone));
 return json_build_object('ok',true,'id',v_id,'no',v_no);
end $function$;

create or replace function public.sim_request(p_vid text, p_name text, p_phone text, p_model text, p_ocr text, p_img text)
returns json language plpgsql security definer set search_path to 'public' as $$
declare v_id bigint; v_no int; v_sec text; d text;
begin
  p_name:=left(trim(coalesce(p_name,'')),60); p_phone:=left(trim(coalesce(p_phone,'')),30); p_vid:=left(coalesce(p_vid,''),80);
  p_model:=left(trim(coalesce(p_model,'')),80); p_ocr:=left(coalesce(p_ocr,''),2000);
  d:=regexp_replace(p_phone,'\D','','g');
  if length(p_name)<2 or length(d)<7 then return json_build_object('ok',false,'msg','اكتب اسمك ورقم هاتفك'); end if;
  if coalesce(p_img,'') !~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$' or length(p_img)>700000 then return json_build_object('ok',false,'msg','الصورة غير صالحة، صوّرها مرة أخرى'); end if;
  select id,no into v_id,v_no from sim_requests where created_at>now()-interval '10 minutes' and (p_vid<>'' and vid=p_vid or regexp_replace(phone,'\D','','g')=d) limit 1;
  if v_id is not null then return json_build_object('ok',true,'no',v_no,'again',true); end if;
  if (select count(*) from sim_requests where created_at>now()-interval '1 day' and (p_vid<>'' and vid=p_vid or regexp_replace(phone,'\D','','g')=d))>=3
     or (select count(*) from sim_requests where created_at>now()-interval '1 minute')>10 then
    return json_build_object('ok',false,'msg','وصلت طلباتك، حاول غداً'); end if;
  insert into sim_requests(no,vid,name,phone,model,ocr,img) values(nextval('public.buy_no_seq'),p_vid,p_name,p_phone,p_model,p_ocr,p_img) returning id,no into v_id,v_no;
  select value into v_sec from app_secrets where name='PUSH_INTERNAL';
  perform net.http_post(url:='https://utjpvjnhffapbwpbkkuc.supabase.co/functions/v1/mea-push',
    headers:=jsonb_build_object('Content-Type','application/json','x-mea-internal',v_sec),
    body:=jsonb_build_object('topic','teacher','id','sreq-'||v_id,'title','📸 '||p_name||' يطلب محاكياً جديداً','body',coalesce(nullif(p_model,''),'صورة داتا شيت')||' · اضغط لرؤية الصورة','url','https://mrelectroai-spec.github.io/mrelectroai/app/#sreq='||v_id));
  return json_build_object('ok',true,'no',v_no);
end $$;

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
 perform public.wa_notify('🎓 '||coalesce(nullif(p_name,''),'طالب')||' أنهى '||bn||' وينتظر موافقتك'||case when coalesce(p_phone,'')<>'' then E'\n📱 '||public.wa_phone(p_phone) else '' end||E'\n\nhttps://mrelectroai-spec.github.io/mrelectroai/app/#st='||p_vid);
 return json_build_object('ok',true);
end $function$;

CREATE OR REPLACE FUNCTION public.mea_tick()
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare b record; j record;
begin
 for b in update call_bookings set reminded=true where status='booked' and not reminded and starts_at>now() and starts_at<=now()+interval '10 minutes' returning * loop
  perform mea_push(mea_utopic(b.vid),'callr-'||b.id,'📞 مكالمتك مع أنور بعد 10 دقائق','استعدّ على واتساب، سيتصل بك أنور مكالمة فيديو','https://mrelectroai-spec.github.io/mrelectroai/app/#call');
  perform mea_push('teacher','callrt-'||b.id,'📞 مكالمة مع '||b.name||' بعد 10 دقائق',b.topic||coalesce(' · '||b.question,''),'https://mrelectroai-spec.github.io/mrelectroai/app/#calls');
 end loop;
 for j in update jobs set rest_done=true where not rest_done and active and rest_at<=now() returning id loop
  perform job_rest_push(j.id);
 end loop;
 begin perform public.wa_morning(); exception when others then null; end;
 begin perform public.wa_sales_monthly(); exception when others then null; end;
end $function$;

select cron.schedule('wa_tick','* * * * *','select public.wa_tick()');
