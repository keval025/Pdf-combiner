-- Row Level Security. The website only uses the public "anon" key, so these rules are
-- what keeps visitors away from private data. The owner uses the Supabase dashboard,
-- which bypasses RLS.

alter table public.services       enable row level security;
alter table public.projects       enable row level security;
alter table public.testimonials   enable row level security;
alter table public.quote_requests enable row level security;

-- Start clean so this file can be re-run safely
drop policy if exists "Public can read active services"        on public.services;
drop policy if exists "Public can read projects"               on public.projects;
drop policy if exists "Public can read approved testimonials"  on public.testimonials;
drop policy if exists "Public can submit a testimonial"        on public.testimonials;
drop policy if exists "Public can submit a quote request"      on public.quote_requests;

-- READ-ONLY public content
create policy "Public can read active services"
  on public.services for select to anon, authenticated
  using (is_active = true);

create policy "Public can read projects"
  on public.projects for select to anon, authenticated
  using (true);

create policy "Public can read approved testimonials"
  on public.testimonials for select to anon, authenticated
  using (is_approved = true);

-- INSERT-ONLY public forms. The WITH CHECK clauses stop a visitor from approving their own
-- review or setting a status/notes value.
create policy "Public can submit a testimonial"
  on public.testimonials for insert to anon, authenticated
  with check (is_approved = false);

create policy "Public can submit a quote request"
  on public.quote_requests for insert to anon, authenticated
  with check (status = 'new' and notes is null);

-- No other policies exist, so the public cannot update or delete anything, and cannot
-- read quote_requests or unapproved testimonials. Belt and braces: remove table privileges
-- the public should never have.
revoke all on public.services, public.projects, public.testimonials, public.quote_requests from anon, authenticated;
grant select on public.services, public.projects, public.testimonials to anon, authenticated;
grant insert on public.testimonials, public.quote_requests to anon, authenticated;
