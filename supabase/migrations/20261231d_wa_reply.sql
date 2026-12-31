-- طلبات الشراء على واتساب الأستاذ: رسالتين قصار بدل رسالة طويلة
-- 1) مين طلب وشو، مع رابط بيفتح محادثة الطالب دغري
-- 2) رد جاهز لحالو (كبسة مطوّلة ونسخ)، فيه السعر وجملة الباكيج
-- سعر المحاكيات بـ app_secrets باسم SIM_PRICES، مثلاً {"default":25,"sim_deye":30} (ما بيبيّن بالتطبيق)

create or replace function public.wa_first_name(p text) returns text language sql immutable as $$
 select case when w[1] ~ '^(ابو|أبو|عبد|ام|أم)$' and coalesce(w[2],'')<>'' then w[1]||' '||w[2] else coalesce(w[1],'') end
 from (select regexp_split_to_array(trim(coalesce(p,'')),'\s+') w) s $$;

create or replace function public.wa_reply_text(p_name text, p_book text) returns text
language plpgsql stable security definer set search_path to 'public' as $$
declare bk text := split_part(coalesce(p_book,''),':',1); kd text := split_part(coalesce(p_book,''),':',2);
  fn text := public.wa_first_name(p_name); hi text; pr jsonb; sp text; bn text; bp text;
begin
  hi := 'مرحبا أستاذ'||case when fn<>'' then ' '||fn else '' end||E'، كيفك؟ 👋\n';
  if bk like 'sim\_%' then
    begin select value::jsonb into pr from app_secrets where name='SIM_PRICES'; exception when others then pr := null; end;
    sp := coalesce(pr->>bk, pr->>'default');
    return hi||'بالنسبة ل'||public.sim_label(bk)||'، سعره '||coalesce(nullif(sp,'')||'$','..$')
      ||E'.\nوإذا مهتم بالمحاكيات التانية، فيك تاخدها بباكج أرخص إلك 😊';
  end if;
  bn := case bk when 'course' then 'كتاب الكهرباء' when 'classic' then 'كتاب Classic Control' when 'solar' then 'كتاب الطاقة الشمسية' when 'knx' then 'كتاب KNX' end;
  bp := case bk when 'course' then '10' when 'classic' then '19' when 'solar' then '39' when 'knx' then '29' end;
  if kd='ask' then return hi||'وصلني سؤالك عن '||coalesce(bn,'الكتب')||'، تفضّل شو سؤالك؟ 😊'; end if;
  if bn is null then
    return hi||case when kd='paper' then E'بالنسبة للكتب الثلاثة مطبوعة، سعرها 61.20$ بدل 68$.\nالتوصيل ببلاش بلبنان والدفع عند الاستلام، ابعتلي عنوانك 🚚'
                    else E'بالنسبة للكتب الثلاثة سوا، سعرها 51$ PDF بدل 68$ 😊' end;
  end if;
  return hi||'بالنسبة ل'||bn||'، سعره '||bp||'$'
    ||case when kd='paper' then E' مطبوع، والتوصيل ببلاش بلبنان، ابعتلي عنوانك 🚚\nوإذا بدك الكتب الثلاثة مطبوعة سوا، بـ61.20$ بدل 68$ 😊'
           else E' PDF.\nوإذا بدك الكتب الثلاثة سوا، بتاخدها بـ51$ بدل 68$ 😊' end;
end $$;
revoke all on function public.wa_reply_text(text,text) from public, anon, authenticated;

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
 -- واتساب: رسالة مين وشو مع رابط محادثته، ورسالة رد جاهزة لحالها للنسخ
 lk:=public.wa_chat_link(p_phone);
 perform public.wa_notify(ttl||case when lk<>'' then lk else E'\n📱 '||p_phone end);
 perform public.wa_notify(public.wa_reply_text(p_name,p_book));
 return json_build_object('ok',true,'id',v_id);
end $function$;
