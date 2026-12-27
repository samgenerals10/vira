-- VIRA Version 1 / Phase 2: Flagship Founder Portfolio Content, Dispatches & Inquiries

create table if not exists public.portfolio_profile (
  id text primary key default 'flagship',
  owner_name text not null default 'Samuel Adjetey Mensah',
  kicker text not null default 'VERIFIED IDENTITY OF RÉSUMÉ AND ACHIEVEMENT',
  headline text not null default 'Verified Identity of Craft & Achievement',
  bio text not null default 'An immutable cryptographic standard for professional credentials, peer reviews, and creative histories — architected for sovereign builders.',
  verified_entries_count integer not null default 48,
  issuers_count integer not null default 12,
  record_started_year text not null default '2019',
  resume_url text default '',
  contact_email text not null default 'samgenerals@gmail.com',
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  category text not null,
  year text not null,
  title text not null,
  summary text not null,
  metric text not null,
  image_url text default '',
  live_url text default '',
  sort_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_dispatches (
  id uuid primary key default gen_random_uuid(),
  tag text not null,
  title text not null,
  excerpt text not null,
  published_label text not null default 'Today',
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.portfolio_inquiries (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null,
  sender_email text not null,
  scope text not null default 'Advisory / Architecture',
  message text not null,
  status text not null default 'new' check (status in ('new', 'reviewed', 'archived')),
  created_at timestamptz not null default now()
);

alter table public.portfolio_profile enable row level security;
alter table public.portfolio_projects enable row level security;
alter table public.portfolio_dispatches enable row level security;
alter table public.portfolio_inquiries enable row level security;

create policy "portfolio_profile_public_read"
  on public.portfolio_profile for select using (true);

create policy "portfolio_profile_founder_write"
  on public.portfolio_profile for all to authenticated
  using (exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true))
  with check (exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true));

create policy "portfolio_projects_public_read"
  on public.portfolio_projects for select using (published = true or exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true));

create policy "portfolio_projects_founder_write"
  on public.portfolio_projects for all to authenticated
  using (exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true))
  with check (exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true));

create policy "portfolio_dispatches_public_read"
  on public.portfolio_dispatches for select using (published = true or exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true));

create policy "portfolio_dispatches_founder_write"
  on public.portfolio_dispatches for all to authenticated
  using (exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true))
  with check (exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true));

create policy "portfolio_inquiries_public_insert"
  on public.portfolio_inquiries for insert with check (true);

create policy "portfolio_inquiries_founder_read"
  on public.portfolio_inquiries for select to authenticated
  using (exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true));

insert into public.portfolio_profile (id) values ('flagship') on conflict (id) do nothing;

insert into public.portfolio_projects (slug, category, year, title, summary, metric, sort_order) values
  ('kentemesh', 'SYSTEMS ARCHITECTURE', '2026', 'KenteMesh — Edge Telemetry Fabric', 'Zero-copy eBPF and Raft observability mesh across 14 West African POPs.', '1.4M events/sec · 99.99% uptime', 1),
  ('foundations-guild', 'TECHNICAL EDUCATION', '2025', 'Foundations Guild — Systems Curriculum', '16-week systems engineering fellowship covering storage engines & consensus.', '420+ engineers mentored', 2),
  ('vira-monograph', 'PRODUCT PLATFORM', '2026', 'VIRA — Living Editorial Monograph', 'Component-driven portfolio SaaS & Founder System built for global professionals.', 'Verified Identity · Phase 2', 3)
on conflict (slug) do nothing;

insert into public.portfolio_dispatches (tag, title, excerpt, published_label) values
  ('RELEASE', 'VIRA Phase 2: Live Supabase Portfolio & Studio Publishing', 'Portfolio projects, dispatches, and Hire Me inquiries now persist directly in Supabase PostgreSQL with RLS.', 'Today'),
  ('ARCHITECTURE', 'Designing Multi-Tenant RLS for Modular Portfolios', 'How VIRA isolates tenant workspaces, snapshots, and Founder System controls behind aal2 MFA.', 'Dec 2026')
on conflict do nothing;
