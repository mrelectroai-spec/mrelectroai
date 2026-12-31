-- الرد الجاهز للمحاكي: السعر 9$ والباكج الكامل 99$ (بيوصل لواتساب الأستاذ بس، مش بالتطبيق)
create or replace function public.wa_reply_text(p_name text, p_book text) returns text
language plpgsql stable security definer set search_path to 'public' as $$
declare bk text := split_part(coalesce(p_book,''),':',1); kd text := split_part(coalesce(p_book,''),':',2);
  fn text := public.wa_first_name(p_name); hi text; pr jsonb; sp text; bn text; bp text;
begin
  hi := 'مرحبا أستاذ'||case when fn<>'' then ' '||fn else '' end||E'، كيفك؟ 👋\n';
  if bk like 'sim\_%' then
    begin select value::jsonb into pr from app_secrets where name='SIM_PRICES'; exception when others then pr := null; end;
    sp := coalesce(pr->>bk, pr->>'default', '9');
    return hi||'بالنسبة ل'||public.sim_label(bk)||'، سعره '||sp||E'$.\n\n'
      ||E'وإذا بدك الباكج الكامل بـ99$ بس:\n🔌 21 ماركة إنفرتر (85 سيري)\n🌾 4 إنفرترات زراعية\n📱 15 تطبيق موبايل\n🔋 143 بطارية ليثيوم\n🔗 والربط وكل شي 😊';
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
