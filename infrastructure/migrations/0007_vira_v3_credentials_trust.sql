-- VIRA Version 3 / Phase 4: Verified Credentials, Issuer Attestations & Trust Ledger

create table if not exists public.verified_credentials (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid,
  portfolio_slug text not null default 'flagship',
  subject_name text not null,
  title text not null,
  issuer_name text not null,
  issuer_domain text not null default '',
  issued_year text not null,
  credential_hash text unique not null,
  evidence_url text default '',
  status text not null default 'pending' check (status in ('pending', 'verified', 'revoked')),
  created_at timestamptz not null default now(),
  verified_at timestamptz
);

create table if not exists public.credential_endorsements (
  id uuid primary key default gen_random_uuid(),
  credential_id uuid not null references public.verified_credentials(id) on delete cascade,
  endorser_name text not null,
  endorser_role text not null,
  quote text not null,
  created_at timestamptz not null default now()
);

alter table public.verified_credentials enable row level security;
alter table public.credential_endorsements enable row level security;

create policy "verified_credentials_public_read"
  on public.verified_credentials for select
  using (status = 'verified' or auth.uid() = owner_user_id or exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true));

create policy "verified_credentials_owner_insert"
  on public.verified_credentials for insert to authenticated
  with check (auth.uid() = owner_user_id);

create policy "verified_credentials_founder_update"
  on public.verified_credentials for update to authenticated
  using (exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true))
  with check (exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true));

create policy "credential_endorsements_public_read"
  on public.credential_endorsements for select using (true);

create policy "credential_endorsements_founder_write"
  on public.credential_endorsements for insert to authenticated
  with check (exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true));

insert into public.verified_credentials (portfolio_slug, subject_name, title, issuer_name, issuer_domain, issued_year, credential_hash, status, verified_at) values
  ('flagship', 'Samuel Adjetey Mensah', 'Edge Telemetry Fabric — 1.4M events/sec Production Audit', 'KenteMesh Engineering Board', 'kentemesh.io', '2026', 'vira_sha256_9f8d4b2a1c7e', 'verified', now()),
  ('flagship', 'Samuel Adjetey Mensah', 'Distributed Systems Fellowship Lead (420+ Engineers)', 'Foundations Guild', 'foundationsguild.org', '2025', 'vira_sha256_3a2f8c1e5d90', 'verified', now()),
  ('flagship', 'Samuel Adjetey Mensah', 'VIRA Cryptographic Identity & RLS Architecture', 'VIRA Trust Authority', 'vira-one-wine.vercel.app', '2026', 'vira_sha256_7f9d1e5c8b44', 'verified', now())
on conflict (credential_hash) do nothing;
