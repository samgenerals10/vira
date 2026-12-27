-- VIRA Phase 1 MVE ERP: Founder Grants, Design Catalogue & Seeded Features

create table if not exists public.founder_grants (
  user_id uuid primary key,
  email text not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.component_catalogue (
  id uuid primary key default gen_random_uuid(),
  component_key text unique not null,
  family text not null check (family in ('navbar', 'loader', 'button', 'section', 'effect')),
  variant_key text not null,
  semver text not null default '0.1.0',
  status text not null default 'InternalTesting'
    check (status in ('Hidden', 'InternalTesting', 'Beta', 'Active', 'Paused', 'Retired')),
  manifest jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.founder_grants enable row level security;
alter table public.component_catalogue enable row level security;

create policy "founder_grants_self_select"
  on public.founder_grants for select
  using (auth.uid() = user_id);

create policy "features_authenticated_read"
  on public.features for select
  to authenticated
  using (true);

create policy "features_founder_write"
  on public.features for all
  to authenticated
  using (
    exists (
      select 1 from public.founder_grants fg
      where fg.user_id = auth.uid() and fg.active = true
    )
  )
  with check (
    exists (
      select 1 from public.founder_grants fg
      where fg.user_id = auth.uid() and fg.active = true
    )
  );

create policy "audit_logs_founder_select"
  on public.audit_logs for select
  to authenticated
  using (
    exists (
      select 1 from public.founder_grants fg
      where fg.user_id = auth.uid() and fg.active = true
    )
  );

create policy "audit_logs_founder_insert"
  on public.audit_logs for insert
  to authenticated
  with check (
    exists (
      select 1 from public.founder_grants fg
      where fg.user_id = auth.uid() and fg.active = true
    )
  );

create policy "catalogue_authenticated_read"
  on public.component_catalogue for select
  to authenticated
  using (true);

insert into public.features (key, lifecycle_state) values
  ('flagship_portfolio', 'InternalTesting'),
  ('portfolio_studio', 'InternalTesting'),
  ('design_catalogue', 'InternalTesting'),
  ('erp_test_bench', 'Active'),
  ('saas_onboarding', 'Hidden'),
  ('resume_studio', 'Hidden'),
  ('career_agent', 'Hidden')
on conflict (key) do nothing;
