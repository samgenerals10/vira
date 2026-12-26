-- VIRA Version 0 / Phase 1 Foundation Schema & RLS Baseline
-- Multi-tenant pool-first isolation with composite tenant keys

create extension if not exists "pgcrypto";

create table if not exists public.tenants (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  kind text not null check (kind in ('personal', 'organisation', 'institution')),
  name text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.memberships (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  user_id uuid not null,
  role text not null check (role in ('owner', 'admin', 'editor', 'member', 'viewer')),
  created_at timestamptz not null default now(),
  unique (tenant_id, user_id)
);

create table if not exists public.features (
  id uuid primary key default gen_random_uuid(),
  key text unique not null,
  lifecycle_state text not null default 'Hidden'
    check (lifecycle_state in ('Hidden', 'InterestTesting', 'InternalTesting', 'Beta', 'Active', 'Paused', 'Retired')),
  version integer not null default 1,
  updated_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid references public.tenants(id) on delete set null,
  actor_user_id uuid not null,
  action text not null,
  resource_type text not null,
  resource_id text not null,
  reason text,
  before_state jsonb,
  after_state jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.outbox_events (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid references public.tenants(id) on delete cascade,
  event_type text not null,
  payload jsonb not null,
  idempotency_key text unique not null,
  status text not null default 'pending' check (status in ('pending', 'processing', 'completed', 'dead_letter')),
  created_at timestamptz not null default now()
);

create table if not exists public.deletion_tombstones (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null,
  resource_type text not null,
  resource_id text not null,
  deleted_at timestamptz not null default now()
);

alter table public.tenants enable row level security;
alter table public.memberships enable row level security;
alter table public.audit_logs enable row level security;
alter table public.outbox_events enable row level security;

create policy "memberships_self_select"
  on public.memberships for select
  using (auth.uid() = user_id);

create policy "tenants_member_select"
  on public.tenants for select
  using (
    exists (
      select 1 from public.memberships m
      where m.tenant_id = tenants.id and m.user_id = auth.uid()
    )
  );
