-- مفتاح واحد: تلفون + لابتوب (إذا أنور سمح).
-- device  = خانة التلفون (متل قبل). device2 = خانة اللابتوب، وبتشتغل بس إذا laptop_ok.
-- التطبيق بيبعت «بصمة:رقم التثبيت» من التلفون، و«بصمة:رقم التثبيت:pc» من اللابتوب.
-- اللابتوب بينعرف برقم التثبيت بس: بصمتو (لغة، شاشة، ساعة، معالج) بتطلع نفسها عند ناس كتير.
-- لابتوب مربوط من قبل بخانة التلفون بيضل شغّال، وإذا انسمح باللابتوب بينتقل لخانتو وبتفضى خانة التلفون.
alter table public.licenses add column if not exists laptop_ok boolean not null default false;
alter table public.licenses add column if not exists device2 text;

create or replace function public.verify_license(p_code text, p_device text, p_tool text)
 returns json language plpgsql security definer set search_path to 'public'
as $function$
declare
  L public.licenses%rowtype;
  tool_list text[];
  d text := coalesce(p_device,'');
  fp text := split_part(coalesce(p_device,''), ':', 1);
  did text := split_part(coalesce(p_device,''), ':', 2);
  pc boolean := split_part(coalesce(p_device,''), ':', 3) = 'pc';
  in1 boolean; in2 boolean; why text;
begin
  select * into L from public.licenses where code = upper(trim(p_code)) limit 1 for update;
  if not found then return json_build_object('ok', false, 'msg', 'المفتاح غير صحيح', 'revoked', true); end if;
  if L.active is not true then return json_build_object('ok', false, 'msg', 'هذا المفتاح موقوف — تواصل معنا', 'revoked', true); end if;
  if L.expires is not null and L.expires < current_date then
    return json_build_object('ok', false, 'msg', 'انتهت صلاحية المفتاح بتاريخ ' || L.expires::text, 'revoked', true);
  end if;
  tool_list := string_to_array(replace(coalesce(L.tools, ''), ' ', ''), ',');
  if not (coalesce(L.tools, '') = '' or (L.tools = 'all' and p_tool not like 'book%') or p_tool = any(tool_list)) then
    return json_build_object('ok', false, 'msg', 'هذا المفتاح لا يشمل هذا الكتاب أو الأداة', 'revoked', true);
  end if;

  in1 := L.device is not null and (L.device = d or (did <> '' and split_part(L.device, ':', 2) = did));
  in2 := L.laptop_ok and L.device2 is not null and did <> '' and split_part(L.device2, ':', 2) = did;

  if in2 then
    update public.licenses set device2 = d where code = L.code;
  elsif pc then
    if in1 and not (L.laptop_ok and L.device2 is null) then
      update public.licenses set device = d where code = L.code;
    elsif L.laptop_ok and L.device2 is null and did <> '' then
      update public.licenses set device2 = d, device = case when in1 then null else device end where code = L.code;
    else
      why := case when L.laptop_ok then 'هذا المفتاح مفعّل على لابتوب آخر. كل مفتاح صالح للابتوب واحد فقط — إذا غيّرت اللابتوب تواصل مع أنور'
                  else 'هذا المفتاح للهاتف فقط. لتفعيله على اللابتوب أيضاً تواصل مع أنور' end;
    end if;
  -- نفس التلفون إذا تطابق رقم التثبيت أو بصمة التلفون
  -- (البصمة بتتغيّر مع الساعة الصيفية، ورقم التثبيت بيتغيّر إذا انمسحت بيانات التطبيق)
  -- بس إذا الخانة للابتوب قديم (:pc) ما منقبل البصمة لحالها
  elsif L.device is null or in1 or (fp <> '' and split_part(L.device, ':', 1) = fp and split_part(L.device, ':', 3) <> 'pc') then
    update public.licenses set device = coalesce(nullif(d,''), device) where code = L.code;
  else
    why := 'هذا المفتاح مفعّل على هاتف آخر. كل مفتاح صالح لهاتف واحد فقط — إذا غيّرت هاتفك تواصل مع أنور';
  end if;

  if why is not null then
    insert into public.license_rejects(code, device, bound) values (L.code, p_device, case when pc then coalesce(L.device2, L.device) else L.device end);
    return json_build_object('ok', false, 'msg', why, 'revoked', false, 'other_device', true);
  end if;
  update public.licenses set uses = coalesce(uses, 0) + 1, last_seen = now() where code = L.code;
  return json_build_object('ok', true, 'name', L.name, 'expires', L.expires, 'tools', L.tools, 'pdf', L.pdf);
end; $function$;

create or replace function public.sim_report(p_code text, p_device text, p_sim text, p_lessons integer, p_total integer, p_projects integer, p_mistakes integer, p_data jsonb)
 returns json language plpgsql security definer set search_path to 'public'
as $function$
declare L public.licenses%rowtype; d text := coalesce(p_device,''); did text := split_part(coalesce(p_device,''),':',2);
begin
  select * into L from public.licenses where code = upper(trim(p_code)) and active is true limit 1;
  if not found or public.sim_token(L.tools, p_sim) is null
     or not coalesce(L.device = d or (did <> '' and split_part(L.device,':',2) = did), false)
    and not coalesce(L.laptop_ok and did <> '' and split_part(L.device2,':',2) = did, false) then
    return json_build_object('ok',false); end if;
  if pg_column_size(p_data) > 20000 then return json_build_object('ok',false); end if;
  insert into public.sim_results(code,sim,name,phone,lessons,total,projects,mistakes,data)
  values(L.code,p_sim,L.name,L.phone,greatest(0,least(p_lessons,99)),greatest(0,least(p_total,99)),greatest(0,least(p_projects,15)),greatest(0,least(p_mistakes,99999)),p_data)
  on conflict (code,sim) do update set name=excluded.name, phone=excluded.phone, lessons=excluded.lessons, total=excluded.total, projects=excluded.projects, mistakes=excluded.mistakes, data=excluded.data, updated_at=now();
  return json_build_object('ok',true);
end $function$;

-- مفتاح انربط بلابتوب بس ما لازم يرجع يبيّن كأنو هدية جديدة
create or replace function public.my_grants(p_vid text)
 returns json language sql stable security definer set search_path to 'public'
as $function$
  select coalesce(json_agg(json_build_object('code',code,'tools',tools,'pdf',pdf)),'[]'::json)
  from public.licenses where vid = p_vid and coalesce(p_vid,'') <> '' and active and device is null and device2 is null;
$function$;
