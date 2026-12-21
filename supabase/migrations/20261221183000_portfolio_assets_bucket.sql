-- Public storage bucket for portfolio assets (CV PDF, certificates, portrait)
insert into storage.buckets (id, name, public)
values ('portfolio-assets', 'portfolio-assets', true)
on conflict (id) do nothing;

-- Anyone can read/download public portfolio assets
create policy "Public read access for portfolio assets"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'portfolio-assets');

-- Only admins can upload, update, or delete portfolio assets
create policy "Admins can upload portfolio assets"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'portfolio-assets' and private.has_role(auth.uid(), 'admin'));

create policy "Admins can update portfolio assets"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'portfolio-assets' and private.has_role(auth.uid(), 'admin'))
  with check (bucket_id = 'portfolio-assets' and private.has_role(auth.uid(), 'admin'));

create policy "Admins can delete portfolio assets"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'portfolio-assets' and private.has_role(auth.uid(), 'admin'));
