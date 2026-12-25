create role anon; create role authenticated; create role service_role;
create schema extensions; create extension pgcrypto schema extensions; create schema net;
create table public.pushes(b jsonb);
create function net.http_post(url text, headers jsonb, body jsonb) returns bigint language sql as $$ insert into public.pushes(b) values(body) returning 1::bigint $$;
create table public.app_secrets(name text primary key, value text); insert into app_secrets values('PUSH_INTERNAL','x');
create table public.licenses(code text primary key,name text,phone text,note text,tools text,expires date,device text,active boolean default true,uses int,last_seen timestamptz,created_at timestamptz default now(),pdf boolean,vid text,price numeric);
create table public.sim_trials(id bigserial primary key, inst text not null unique, phone text not null unique, name text, sim text, started_at timestamptz default now(), ends_at timestamptz);
create table public.students(client_id text, course text, vid text, name text, phone text);
create table public.lab_progress(id bigserial, vid text, name text); create table public.site_leads(id bigserial, vid text, name text, phone text);
create function public.sim_known(p text) returns boolean language sql as $$ select p in ('sim_deye','sim_deye5','sim_deye110','sim_fel','sim_gro','sim_vol','sim_must','sim_sum','sim_par','sim_bat','sim_agri') $$;
create table public.adm(on_ boolean); insert into adm values(true);
create function public.is_site_admin() returns boolean language sql as $$ select on_ from public.adm $$;

create table public.sim_results(code text, name text); create table public.course_results(id bigserial, client_id text, name text);
do $$ declare t text; begin foreach t in array array['job_applies','lab_resets','course_unlocks','path_approvals','verified_people','certificates','call_bookings','buy_requests','cv_profiles','ai_chats','sample_leads','page_views'] loop execute format('create table public.%I(vid text, name text)',t); end loop; end $$;
