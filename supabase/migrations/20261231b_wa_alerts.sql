-- رسائل واتساب إضافية للأستاذ (بنفس بوت CallMeBot):
-- 1) انتهاء تجربة الـ24 ساعة لحدا ما اشترى  2) ملخّص كل يوم الساعة 8 الصبح (بيروت)
-- 3) طالب علق بمشروع بالمختبر  4) طالب عم يغلط كتير بمحاكي

create or replace function public.sim_label(p text) returns text language sql immutable as $$
 select case p when 'sim_deye' then 'محاكي Deye 125 kW' when 'sim_deye5' then 'محاكي Deye 5 kW' when 'sim_deye110' then 'محاكي Deye On-Grid' when 'sim_fel' then 'محاكي Felicity' when 'sim_gro' then 'محاكي Growatt' when 'sim_grog' then 'محاكي Growatt On-Grid' when 'sim_sof' then 'محاكي Sofar HYD-T1' when 'sim_sls' then 'محاكي Solis S6' when 'sim_hua' then 'محاكي Huawei SUN2000' when 'sim_sgw' then 'محاكي Sungrow' when 'sim_gdw' then 'محاكي GoodWe' when 'sim_deye16' then 'محاكي Deye 12-18 kW' when 'sim_deye3p' then 'محاكي Deye 3 فاز' when 'sim_sofh' then 'محاكي Sofar المنزلي' when 'sim_vol' then 'محاكي Voltronic' when 'sim_must' then 'محاكي MUST' when 'sim_sum' then 'محاكي Sumry' when 'sim_par' then 'محاكي Parallel' when 'sim_bat' then 'محاكي البطاريات' when 'sim_dgl' then 'محاكي الـWi-Fi Dongle' when 'sim_agri' then 'محاكي الإنفرترات الزراعية' else coalesce(p,'') end $$;

-- رابط محادثة مباشرة مع الطالب (إذا الرقم دولي)
create or replace function public.wa_chat_link(p text) returns text language sql immutable as $$
 select case when d ~ '^[1-9][0-9]{9,14}$' then E'\n💬 https://wa.me/'||d else '' end from (select regexp_replace(coalesce(p,''),'\D','','g') d) s $$;

alter table public.sim_trials add column if not exists end_notified timestamptz;
update public.sim_trials set end_notified=now() where end_notified is null and ends_at<=now();

create table if not exists public.wa_log(k text primary key, at timestamptz not null default now());
alter table public.wa_log enable row level security;
revoke all on public.wa_log from anon, authenticated;

-- 1) انتهاء التجارب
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
      ||case when coalesce(ph,'')<>'' then E'\n📱 '||ph else '' end||E'\nهذا وقت مناسب لتتواصل معه.'||public.wa_chat_link(ph));
  end loop;
end $$;

-- 2) ملخّص الصبح، مرة باليوم بعد الساعة 8 بتوقيت بيروت
create or replace function public.wa_morning() returns void language plpgsql security definer set search_path to 'public' as $$
declare lt timestamp := now() at time zone 'Asia/Beirut'; td date := lt::date; y date := td-1; a timestamptz; b timestamptz; m text;
begin
  if lt::time < time '08:00' then return; end if;
  if not exists(select 1 from app_secrets where name='WA_KEY' and coalesce(value,'')<>'') then return; end if;
  insert into wa_log(k) values('morning:'||td) on conflict do nothing;
  if not found then return; end if;
  a := y::timestamp at time zone 'Asia/Beirut'; b := td::timestamp at time zone 'Asia/Beirut';
  m := '☀️ صباح الخير يا أستاذ، ملخّص أمس '||to_char(y,'DD/MM')
    ||E'\n👥 حسابات جديدة: '||(select count(*) from app_users where created_at>=a and created_at<b)||' (المجموع '||(select count(*) from app_users)||')'
    ||E'\n⏳ تجارب بدأت: '||(select count(*) from sim_trials where started_at>=a and started_at<b)||' · تعمل الآن: '||(select count(*) from sim_trials where ends_at>now())
    ||E'\n🛒 طلبات جديدة: '||(select count(*) from buy_requests where created_at>=a and created_at<b)||' · بلا ردّ: '||(select count(*) from buy_requests where sent_at is null and created_at>now()-interval '30 days')
    ||E'\n🔑 مفاتيح جديدة: '||(select count(*) from licenses where created_at>=a and created_at<b)
    ||E'\n🎓 بانتظار موافقتك: '||(select count(*) from path_approvals where status='pending')
    ||E'\n🛠️ مشاريع أنجزها الطلاب: '||(select count(*) from lab_progress where done_at>=a and done_at<b)
    ||E'\n\nhttps://mrelectroai-spec.github.io/mrelectroai/app/';
  perform public.wa_notify(m);
end $$;

-- 3) طالب علق بمشروع: عند 15 و30 محاولة بدون ما يخلّص
create or replace function public.wa_lab_stuck() returns trigger language plpgsql security definer set search_path to 'public' as $$
declare o int := case when tg_op='INSERT' then 0 else coalesce(old.checks,0) end; pn text;
begin
  if new.done_at is not null or not ((new.checks>=15 and o<15) or (new.checks>=30 and o<30)) then return new; end if;
  pn := case new.project when 'dol' then 'تشغيل المحرك وإيقافه' when 'rev' then 'عكس اتجاه المحرك' when 'yd' then 'Star-Delta' when 'ats' then 'ATS' when 'fire' then 'إنذار الحريق' when 'room' then 'غرفة: إنارة ودرج' when 'flat' then 'لوحة توزيع شقة' when 'load' then 'حساب الحمل' when 'knx1' then 'KNX: غرفة نوم' when 'knx2' then 'KNX: الصالون' when 'knx3' then 'KNX: المدخل والممر' when 'knx4' then 'KNX: تكييف وتدفئة' when 'knx5' then 'KNX: بيت متكامل' else new.project end;
  perform public.wa_notify('🛠️ '||coalesce(nullif(new.name,''),'طالب')||' متعثّر في مشروع «'||pn||'»'
    ||E'\n'||new.checks||' محاولة، وأفضل نتيجة '||coalesce(new.best,0)||'/'||coalesce(new.total,0)
    ||case when jsonb_typeof(new.last_fail)='array' and jsonb_array_length(new.last_fail)>0 then E'\n❌ '||left(new.last_fail->>0,140) else '' end
    ||case when coalesce(new.phone,'')<>'' then E'\n📱 '||new.phone else '' end||public.wa_chat_link(new.phone)
    ||E'\n\nhttps://mrelectroai-spec.github.io/mrelectroai/app/#lab='||new.id);
  return new;
exception when others then return new;
end $$;
drop trigger if exists lab_stuck_wa on public.lab_progress;
create trigger lab_stuck_wa after update of checks on public.lab_progress for each row execute function public.wa_lab_stuck();

-- 4) طالب عم يغلط كتير بمحاكي: عند 15 و40 غلطة
create or replace function public.wa_sim_stuck() returns trigger language plpgsql security definer set search_path to 'public' as $$
declare o int := case when tg_op='INSERT' then 0 else coalesce(old.mistakes,0) end;
begin
  if not ((new.mistakes>=15 and o<15) or (new.mistakes>=40 and o<40)) then return new; end if;
  perform public.wa_notify('🎛️ '||coalesce(nullif(new.name,''),'طالب')||' يخطئ كثيراً في '||public.sim_label(new.sim)
    ||E'\n'||new.mistakes||' خطأ · الدروس '||coalesce(new.lessons,0)||'/'||coalesce(new.total,0)||' · المشاريع '||coalesce(new.projects,0)
    ||case when coalesce(new.phone,'')<>'' then E'\n📱 '||new.phone else '' end||public.wa_chat_link(new.phone));
  return new;
exception when others then return new;
end $$;
drop trigger if exists sim_stuck_wa on public.sim_results;
create trigger sim_stuck_wa after insert or update of mistakes on public.sim_results for each row execute function public.wa_sim_stuck();

revoke all on function public.wa_trial_ends() from public, anon, authenticated;
revoke all on function public.wa_morning() from public, anon, authenticated;
revoke all on function public.wa_lab_stuck() from public, anon, authenticated;
revoke all on function public.wa_sim_stuck() from public, anon, authenticated;

-- كل 3 دقايق: المكالمات والوظائف متل قبل، وبعدين التجارب الخالصة وملخّص الصبح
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
 begin perform public.wa_trial_ends(); exception when others then null; end;
 begin perform public.wa_morning(); exception when others then null; end;
end $function$;
