-- أرقام للطلبات بتبلّش من 1200، بتطلع برسائل واتساب الأستاذ
create sequence if not exists public.buy_no_seq start 1200;
alter table public.buy_requests add column if not exists no int;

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
 -- واتساب: أول رسالة رقم الطلب وشو ورقم الطالب، وبعدها الرد الجاهز وآخرو رقم الطلب (للنسخ أو التحويل)
 perform public.wa_notify('🧾 طلب رقم '||v_no||E'\n'||ttl||E'\n📱 '||public.wa_phone(p_phone));
 perform public.wa_notify(public.wa_reply_text(p_name,p_book)||E'\n\n🧾 رقم طلبك: '||v_no);
 return json_build_object('ok',true,'id',v_id,'no',v_no);
end $function$;
