-- ملخّص المبيعات على واتساب الأستاذ: يوم 6 من كل شهر الساعة 9 بالليل (بيروت)،
-- من 7 الشهر الماضي لهلّق. يلّي مسجّل إلو سعر = اشترى، والباقي = مبعوت بلا دفع.
-- ما بينحسبوا: مفاتيح مراجعة Google Play، ومفاتيح أنور الشخصية والتجارب.

create or replace function public.sales_tools_label(p text) returns text language sql stable as $$
 with t as (select array(select trim(x) from unnest(string_to_array(coalesce(p,''),',')) x where trim(x)<>'') a)
 select nullif(concat_ws('+',
   case when a @> array['book','book2','book3','book4'] then 'الكتب الأربعة'
        when a @> array['book','book2','book3'] then 'الكتب الثلاثة'
        else nullif(concat_ws('+', case when 'book'=any(a) then 'كهرباء' end, case when 'book2'=any(a) then 'Classic' end,
                                   case when 'book3'=any(a) then 'شمسية' end, case when 'book4'=any(a) then 'KNX' end),'') end,
   case when 'sim_all'=any(a) then 'باكيج المحاكيات'
        else (select 'محاكي '||string_agg(distinct replace(public.sim_label(regexp_replace(x,'_l$','')),'محاكي ',''),'+')
              from unnest(a) x where x like 'sim\_%') end,
   case when 'all'=any(a) then 'الأدوات' end),'') from t $$;

create or replace function public.wa_sales(p_from timestamptz, p_to timestamptz default now(), p_dry boolean default false)
returns text[] language plpgsql security definer set search_path to 'public' as $$
declare me text := right((select regexp_replace(coalesce(value,''),'\D','','g') from app_secrets where name='WA_PHONE'),8);
  r record; L text[] := '{}'; C text[] := '{}'; cur text; np int := 0; nf int := 0; tot numeric := 0; n int; i int; ln text; pm text;
begin
  for r in
    with s as (
      select l.*, right(regexp_replace(coalesce(l.phone,''),'\D','','g'),8) p8 from licenses l
      where l.created_at>=p_from and l.created_at<p_to
        and coalesce(l.note,'') not ilike '%Google Play%'
        and coalesce(l.name,'') not ilike 'أنور الجاسم%' and coalesce(l.name,'') not ilike '%test%'
        and not (coalesce(me,'')<>'' and right(regexp_replace(coalesce(l.phone,''),'\D','','g'),8)=me))
    select s.*, coalesce(s.price,0)>0 paid from s
    where coalesce(s.price,0)>0
       or not exists(select 1 from s s2 where coalesce(s2.price,0)>0 and length(s.p8)>=7 and s2.p8=s.p8)
    order by coalesce(s.price,0)>0 desc, s.created_at
  loop
    if r.paid then
      if np=0 then L := L||'✅ اشتروا:'::text; end if;
      np := np+1; tot := tot+r.price;
      pm := case when r.note ~* 'wish' then 'Whish' when r.note ~ 'شام كاش' then 'شام كاش' when r.note ~* 'cash|كاش' then 'Cash'
                 when r.note ~* 'omt' then 'OMT' when r.note ~* 'usdt|binance' then 'USDT' end;
      ln := np||'. '||left(coalesce(nullif(trim(r.name),''),'بلا اسم'),28)||coalesce(' · '||public.sales_tools_label(r.tools),'')
            ||' · '||trim_scale(r.price)||'$'||coalesce(' · '||pm,'');
    else
      if nf=0 then L := L||(case when np>0 then E'\n' else '' end||'🎁 مبعوت بلا دفع:'); end if;
      nf := nf+1;
      ln := nf||'. '||left(coalesce(nullif(trim(r.name),''),'بلا اسم'),28)||coalesce(' · '||public.sales_tools_label(r.tools),'')
            ||coalesce(' · '||case when coalesce(r.name,'') ~ 'بلاك نوفمبر' then null when r.note ~ 'بلاك نوفمبر' then 'هدية بلاك نوفمبر'
                                  when r.note ~ 'تجربة' then 'تجربة' when r.note ~ 'مجاني' then 'مجاني' end,'');
    end if;
    L := L||ln;
  end loop;

  cur := '💰 مبيعات MrElectroAI من '||to_char(p_from at time zone 'Asia/Beirut','DD/MM')||' لـ '||to_char((p_to - interval '1 second') at time zone 'Asia/Beirut','DD/MM')
    ||case when np+nf=0 then E'\nما في مفاتيح جديدة بهالفترة.'
           else E'\n✅ اشتروا: '||np||' · المجموع '||trim_scale(tot)||'$'||E'\n🎁 مبعوت بلا دفع: '||nf||E'\n' end;
  foreach ln in array L loop
    if length(cur)+1+length(ln) > 840 then C := C||cur; cur := ln; else cur := cur||E'\n'||ln; end if;
  end loop;
  C := C||cur;
  n := array_length(C,1);
  if n>1 then for i in 1..n loop C[i] := '('||i||'/'||n||') '||C[i]; end loop; end if;
  if not p_dry then
    for i in 1..n loop perform public.wa_notify(C[i]); end loop;
  end if;
  return C;
end $$;

-- يوم 6 بالشهر بعد الساعة 9 بالليل: من آخر ملخّص (أو من 7 الشهر الماضي) لهلّق
create or replace function public.wa_sales_monthly() returns void language plpgsql security definer set search_path to 'public' as $$
declare lt timestamp := now() at time zone 'Asia/Beirut'; td date := lt::date; ck text := 'sales:'||to_char(lt,'YYYY-MM'); f timestamptz;
begin
  if extract(day from td)<>6 or lt::time < time '21:00' then return; end if;
  if not exists(select 1 from app_secrets where name='WA_KEY' and coalesce(value,'')<>'') then return; end if;
  insert into wa_log(k) values(ck) on conflict do nothing;
  if not found then return; end if;
  select max(at) into f from wa_log where k like 'sales:%' and k<>ck;
  f := coalesce(f, ((date_trunc('month',td) - interval '1 month')::date + 6)::timestamp at time zone 'Asia/Beirut');
  perform public.wa_sales(f, now());
end $$;

revoke all on function public.wa_sales(timestamptz,timestamptz,boolean) from public, anon, authenticated;
revoke all on function public.wa_sales_monthly() from public, anon, authenticated;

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
 begin perform public.wa_sales_monthly(); exception when others then null; end;
end $function$;
