-- Storage buckets.
--   project-images : public read (portfolio + service photos). Owner uploads in the dashboard.
--   quote-uploads  : visitors may upload, but nobody can read or list from the public site.
--                    The owner views files in the Supabase dashboard.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('project-images', 'project-images', true, 10485760, array['image/jpeg','image/png','image/webp','image/avif']),
  ('quote-uploads',  'quote-uploads',  false, 5242880,  array['image/jpeg','image/png','image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can view project images"      on storage.objects;
drop policy if exists "Public can upload quote photos"      on storage.objects;

-- project-images is a public bucket, so files are served by URL. This policy additionally
-- allows listing/reading through the API.
create policy "Public can view project images"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'project-images');

-- quote-uploads: INSERT only. No select/update/delete policy = no public read, list or delete.
create policy "Public can upload quote photos"
  on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'quote-uploads');
