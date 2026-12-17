-- فيديو صفحة الكتب: أنور بس بيرفعو، والعالم بتشوفو
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site_media','site_media', true, 52428800, array['video/mp4','video/quicktime','video/webm','video/3gpp','video/x-matroska'])
on conflict (id) do nothing;

create policy site_media_admin_ins on storage.objects for insert to authenticated
  with check (bucket_id = 'site_media' and public.is_site_admin());
create policy site_media_admin_upd on storage.objects for update to authenticated
  using (bucket_id = 'site_media' and public.is_site_admin()) with check (bucket_id = 'site_media' and public.is_site_admin());
create policy site_media_admin_del on storage.objects for delete to authenticated
  using (bucket_id = 'site_media' and public.is_site_admin());

create policy ss_public_books_video on public.site_settings for select
  using (key = 'books_video');
