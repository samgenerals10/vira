-- VIRA Version 1 / Phase 2 Step 2: Experience Timeline, Credentials & Settings Persistence

create table if not exists public.portfolio_experiences (
  id uuid primary key default gen_random_uuid(),
  role text not null,
  organisation text not null,
  period text not null,
  summary text not null,
  sort_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.portfolio_credentials (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  issuer text not null,
  year text not null,
  badge text not null default 'VERIFIED',
  sort_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.site_active_config
  add column if not exists active_effect text not null default 'effect-none',
  add column if not exists settings jsonb not null default '{}'::jsonb;

alter table public.portfolio_experiences enable row level security;
alter table public.portfolio_credentials enable row level security;

create policy "portfolio_experiences_public_read"
  on public.portfolio_experiences for select using (published = true or exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true));

create policy "portfolio_experiences_founder_write"
  on public.portfolio_experiences for all to authenticated
  using (exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true))
  with check (exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true));

create policy "portfolio_credentials_public_read"
  on public.portfolio_credentials for select using (published = true or exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true));

create policy "portfolio_credentials_founder_write"
  on public.portfolio_credentials for all to authenticated
  using (exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true))
  with check (exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true));

insert into public.portfolio_experiences (role, organisation, period, summary, sort_order) values
  ('Founder & Principal Systems Architect', 'VIRA Platform', '2025 — Present', 'Architected multi-tenant portfolio SaaS, cryptographic credential ledger, and Founder Management System.', 1),
  ('Lead Systems Educator & Mentor', 'Foundations Guild', '2022 — 2025', 'Mentored 420+ engineers across distributed consensus, storage engines, and resilient cloud architecture.', 2),
  ('Senior Infrastructure Engineer', 'KenteMesh Labs', '2019 — 2022', 'Designed low-latency eBPF telemetry pipelines serving 1.4M events/sec across 14 West African POPs.', 3)
on conflict do nothing;

insert into public.portfolio_credentials (title, issuer, year, badge, sort_order) values
  ('Distributed Systems & Consensus Fellowship', 'Foundations Guild', '2024', 'ATTESTED', 1),
  ('Cloud Native Security & RLS Architecture', 'VIRA Authority', '2025', 'VERIFIED', 2),
  ('B.Sc. Computer Science & Engineering', 'University Registry', '2019', 'ANCHORED', 3)
on conflict do nothing;
