-- Bass Carpentry: core tables
-- Run order: 0001 (tables) -> 0002 (RLS) -> 0003 (storage) -> seed.sql (optional sample data)

create extension if not exists "pgcrypto";

-- Services shown on the Services page and Home page
create table if not exists public.services (
  id          uuid primary key default gen_random_uuid(),
  title       text not null check (char_length(title) between 1 and 120),
  slug        text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  description text not null default '',
  image_url   text,
  sort_order  integer not null default 0,
  is_active   boolean not null default true,
  created_at  timestamptz not null default now()
);

-- Portfolio projects
create table if not exists public.projects (
  id              uuid primary key default gen_random_uuid(),
  title           text not null check (char_length(title) between 1 and 160),
  description     text not null default '',
  category        text not null check (char_length(category) between 1 and 60),
  cover_image_url text,
  images          text[] not null default '{}',
  is_featured     boolean not null default false,
  created_at      timestamptz not null default now()
);

-- Customer reviews (hidden until approved)
create table if not exists public.testimonials (
  id            uuid primary key default gen_random_uuid(),
  customer_name text not null check (char_length(customer_name) between 1 and 80),
  location      text check (location is null or char_length(location) <= 80),
  rating        integer not null check (rating between 1 and 5),
  message       text not null check (char_length(message) between 1 and 1500),
  is_approved   boolean not null default false,
  created_at    timestamptz not null default now()
);

-- Quote requests from the contact form (private: owner reads them in the dashboard)
create table if not exists public.quote_requests (
  id             uuid primary key default gen_random_uuid(),
  name           text not null check (char_length(name) between 1 and 100),
  phone          text not null check (char_length(phone) between 7 and 30),
  email          text not null check (char_length(email) between 3 and 254),
  service        text not null check (char_length(service) between 1 and 120),
  description    text not null check (char_length(description) between 1 and 4000),
  budget         text check (budget is null or char_length(budget) <= 60),
  contact_method text check (contact_method is null or char_length(contact_method) <= 30),
  photo_urls     text[] not null default '{}' check (cardinality(photo_urls) <= 5),
  status         text not null default 'new' check (status in ('new', 'contacted', 'quoted', 'won', 'lost', 'archived')),
  notes          text,
  created_at     timestamptz not null default now()
);

create index if not exists services_sort_idx on public.services (sort_order);
create index if not exists projects_created_idx on public.projects (created_at desc);
create index if not exists testimonials_created_idx on public.testimonials (created_at desc);
create index if not exists quote_requests_created_idx on public.quote_requests (created_at desc);
