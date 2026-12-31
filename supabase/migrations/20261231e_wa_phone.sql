-- خدمة البوت بترفض الرسائل يلّي فيها رابط wa.me (403)، فمنحط رقم الطالب بصيغة دولية +XXX، والواتساب بيخلّيه ينكبس
create or replace function public.wa_phone(p text) returns text language sql immutable as $$
 select case when d ~ '^[1-9][0-9]{9,14}$' then '+'||d else trim(coalesce(p,'')) end from (select regexp_replace(coalesce(p,''),'\D','','g') d) s $$;
create or replace function public.wa_chat_link(p text) returns text language sql immutable as $$ select ''::text $$;

create or replace function public.wa_trial_ends() returns void language plpgsql security definer set search_path to 'public' as $$
declare t record; nm text; ph text; d text; lic boolean;
begin
  for t in update sim_trials set end_notified=now() where end_notified is null and ends_at<=now() returning * loop
    select coalesce(nullif(u.name,''),t.name), coalesce(nullif(u.phone,''),t.phone) into nm, ph from (select 1) x left join app_users u on u.id=t.uid;
    if coalesce(ph,'') like 'x%' then ph:=''; end if;
    d := regexp_replace(coalesce(ph,''),'\D','','g');
    select exists(select 1 from licenses l where l.active and length(d)>=7 and right(regexp_replace(coalesce(l.phone,''),'\D','','g'),8)=right(d,8) and public.sim_token(l.tools,t.sim) is not null) into lic;
    if lic then continue; end if;
    perform public.wa_notify('⏰ انتهت تجربة '||coalesce(nullif(nm,''),'طالب')||': '||public.sim_label(t.sim)||' (24 ساعة)'
      ||case when coalesce(ph,'')<>'' then E'\n📱 '||public.wa_phone(ph) else '' end||E'\nهذا وقت مناسب لتتواصل معه.');
  end loop;
end $$;

create or replace function public.wa_lab_stuck() returns trigger language plpgsql security definer set search_path to 'public' as $$
declare o int := case when tg_op='INSERT' then 0 else coalesce(old.checks,0) end; pn text;
begin
  if new.done_at is not null or not ((new.checks>=15 and o<15) or (new.checks>=30 and o<30)) then return new; end if;
  pn := case new.project when 'dol' then 'تشغيل المحرك وإيقافه' when 'rev' then 'عكس اتجاه المحرك' when 'yd' then 'Star-Delta' when 'ats' then 'ATS' when 'fire' then 'إنذار الحريق' when 'room' then 'غرفة: إنارة ودرج' when 'flat' then 'لوحة توزيع شقة' when 'load' then 'حساب الحمل' when 'knx1' then 'KNX: غرفة نوم' when 'knx2' then 'KNX: الصالون' when 'knx3' then 'KNX: المدخل والممر' when 'knx4' then 'KNX: تكييف وتدفئة' when 'knx5' then 'KNX: بيت متكامل' else new.project end;
  perform public.wa_notify('🛠️ '||coalesce(nullif(new.name,''),'طالب')||' متعثّر في مشروع «'||pn||'»'
    ||E'\n'||new.checks||' محاولة، وأفضل نتيجة '||coalesce(new.best,0)||'/'||coalesce(new.total,0)
    ||case when jsonb_typeof(new.last_fail)='array' and jsonb_array_length(new.last_fail)>0 then E'\n❌ '||left(new.last_fail->>0,140) else '' end
    ||case when coalesce(new.phone,'')<>'' then E'\n📱 '||public.wa_phone(new.phone) else '' end
    ||E'\n\nhttps://mrelectroai-spec.github.io/mrelectroai/app/#lab='||new.id);
  return new;
exception when others then return new;
end $$;

create or replace function public.wa_sim_stuck() returns trigger language plpgsql security definer set search_path to 'public' as $$
declare o int := case when tg_op='INSERT' then 0 else coalesce(old.mistakes,0) end;
begin
  if not ((new.mistakes>=15 and o<15) or (new.mistakes>=40 and o<40)) then return new; end if;
  perform public.wa_notify('🎛️ '||coalesce(nullif(new.name,''),'طالب')||' يخطئ كثيراً في '||public.sim_label(new.sim)
    ||E'\n'||new.mistakes||' خطأ · الدروس '||coalesce(new.lessons,0)||'/'||coalesce(new.total,0)||' · المشاريع '||coalesce(new.projects,0)
    ||case when coalesce(new.phone,'')<>'' then E'\n📱 '||public.wa_phone(new.phone) else '' end);
  return new;
exception when others then return new;
end $$;

CREATE OR REPLACE FUNCTION public.buy_request(p_name text, p_phone text, p_vid text, p_book text)
 RETURNS json
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v_id bigint; v_sec text; bn text; bk text; kd text; ttl text; lk text;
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
 -- واتساب: رسالة مين وشو مع رقمه (بينكبس)، ورسالة رد جاهزة لحالها للنسخ
 perform public.wa_notify(ttl||E'\n📱 '||public.wa_phone(p_phone));
 perform public.wa_notify(public.wa_reply_text(p_name,p_book));
 return json_build_object('ok',true,'id',v_id);
end $function$;
