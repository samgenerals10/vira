-- VIRA Version 2 / Phase 3: Multi-Tenant Portfolio SaaS, 6 Profile Families, Shareable Slugs & Paystack Billing

create table if not exists public.saas_plans (
  key text primary key,
  name text not null,
  price_usd_monthly integer not null,
  max_projects integer not null,
  custom_domain_enabled boolean not null default false,
  badge text not null default '',
  features jsonb not null default '[]'::jsonb
);

create table if not exists public.tenant_portfolios (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  owner_user_id uuid not null,
  slug text unique not null,
  display_name text not null,
  profile_family text not null check (
    profile_family in (
      'Engineering & Tech',
      'Design & Creative',
      'Executive & Consulting',
      'Academic & Research',
      'Educator & Mentor',
      'Founder & Venture'
    )
  ),
  headline text not null,
  bio text not null,
  theme text not null default 'white' check (theme in ('white', 'black')),
  projects jsonb not null default '[]'::jsonb,
  dispatches jsonb not null default '[]'::jsonb,
  custom_domain text default '',
  plan_key text not null default 'free' references public.saas_plans(key),
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.saas_subscriptions (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  user_id uuid not null,
  plan_key text not null references public.saas_plans(key),
  paystack_reference text unique not null,
  amount_minor integer not null default 0,
  currency text not null default 'USD',
  status text not null default 'pending' check (status in ('pending', 'active', 'cancelled', 'failed')),
  created_at timestamptz not null default now()
);

alter table public.saas_plans enable row level security;
alter table public.tenant_portfolios enable row level security;
alter table public.saas_subscriptions enable row level security;

create policy "saas_plans_public_read"
  on public.saas_plans for select using (true);

create policy "tenant_portfolios_public_read"
  on public.tenant_portfolios for select
  using (published = true or auth.uid() = owner_user_id or exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true));

create policy "tenant_portfolios_owner_write"
  on public.tenant_portfolios for all to authenticated
  using (auth.uid() = owner_user_id or exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true))
  with check (auth.uid() = owner_user_id or exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true));

create policy "saas_subscriptions_owner_read"
  on public.saas_subscriptions for select to authenticated
  using (auth.uid() = user_id or exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true));

create policy "saas_subscriptions_owner_insert"
  on public.saas_subscriptions for insert to authenticated
  with check (auth.uid() = user_id);

insert into public.saas_plans (key, name, price_usd_monthly, max_projects, custom_domain_enabled, badge, features) values
  ('free', 'Starter', 0, 5, false, 'FREE', '["Shareable /p/<slug> URL", "Up to 5 Verified Projects", "White & Black Modes", "Royal Violet Editorial Theme"]'::jsonb),
  ('pro', 'Professional', 19, 25, true, 'POPULAR', '["Custom Domain Routing", "Up to 25 Verified Projects", "All 10 Portfolio Effects", "Cloudinary Media Uploads"]'::jsonb),
  ('studio', 'Studio / Institution', 49, 100, true, 'ENTERPRISE', '["Multi-Identity Workspaces", "100+ Verified Projects", "Issuer Attestation Badges", "Priority Audit & Analytics"]'::jsonb)
on conflict (key) do update set
  price_usd_monthly = excluded.price_usd_monthly,
  max_projects = excluded.max_projects,
  custom_domain_enabled = excluded.custom_domain_enabled,
  features = excluded.features;
