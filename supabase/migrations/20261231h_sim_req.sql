-- طلب محاكي جديد: الطالب بيصوّر الداتا شيت، وبيوصل لأنور عالبوت ورقم الطلب من نفس عدّاد الطلبات (1200…)
create table if not exists public.sim_requests(
  id bigserial primary key, no int, created_at timestamptz not null default now(),
  vid text, name text, phone text, model text, ocr text, img text,
  ready_sim text, ready_at timestamptz);
alter table public.sim_requests enable row level security;
revoke all on public.sim_requests from anon, authenticated;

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
  perform public.wa_notify('📸 طلب محاكي جديد رقم '||v_no||E'\n'||p_name||' يطلب محاكي: '||coalesce(nullif(p_model,''),'(ما انقرأ الموديل)')
    ||E'\n📱 '||public.wa_phone(p_phone)||E'\n\nالصورة:\nhttps://mrelectroai-spec.github.io/mrelectroai/app/#sreq='||v_id);
  return json_build_object('ok',true,'no',v_no);
end $$;
revoke all on function public.sim_request(text,text,text,text,text,text) from public;
grant execute on function public.sim_request(text,text,text,text,text,text) to anon, authenticated;

-- للأستاذ بس
create or replace function public.sim_req_get(p_id bigint) returns json language plpgsql stable security definer set search_path to 'public' as $$
begin
  if not public.is_site_admin() then return null; end if;
  return (select row_to_json(r) from sim_requests r where id=p_id);
end $$;
create or replace function public.sim_req_ready(p_id bigint, p_sim text) returns json language plpgsql security definer set search_path to 'public' as $$
begin
  if not public.is_site_admin() then return json_build_object('ok',false); end if;
  update sim_requests set ready_sim=left(p_sim,40), ready_at=now() where id=p_id;
  return json_build_object('ok',found);
end $$;
revoke all on function public.sim_req_get(bigint) from public, anon;
revoke all on function public.sim_req_ready(bigint,text) from public, anon;
grant execute on function public.sim_req_get(bigint) to authenticated;
grant execute on function public.sim_req_ready(bigint,text) to authenticated;
