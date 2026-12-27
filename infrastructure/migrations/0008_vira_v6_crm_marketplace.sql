-- VIRA Version 6 / Phase 7: Business CRM Pipeline & 6 Creator Marketplaces

create table if not exists public.crm_deals (
  id uuid primary key default gen_random_uuid(),
  inquiry_id uuid references public.portfolio_inquiries(id) on delete set null,
  client_name text not null,
  client_email text not null,
  scope text not null,
  stage text not null default 'lead' check (stage in ('lead', 'proposal', 'contracted', 'in_progress', 'invoiced', 'paid')),
  value_usd integer not null default 0,
  notes text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.marketplace_listings (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid,
  slug text unique not null,
  category text not null check (category in ('Templates', 'Components', 'Digital Products', 'Mentorship', 'Courses', 'AI Agents')),
  title text not null,
  summary text not null,
  price_usd integer not null default 0,
  seller_name text not null default 'Samuel Adjetey Mensah',
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.crm_deals enable row level security;
alter table public.marketplace_listings enable row level security;

create policy "crm_deals_founder_all"
  on public.crm_deals for all to authenticated
  using (exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true))
  with check (exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true));

create policy "marketplace_listings_public_read"
  on public.marketplace_listings for select
  using (published = true or auth.uid() = owner_user_id);

create policy "marketplace_listings_auth_insert"
  on public.marketplace_listings for insert to authenticated
  with check (auth.uid() = owner_user_id or exists (select 1 from public.founder_grants fg where fg.user_id = auth.uid() and fg.active = true));

insert into public.marketplace_listings (slug, category, title, summary, price_usd, seller_name) values
  ('royal-violet-portfolio-kit', 'Templates', 'VIRA Royal Violet Portfolio Kit', 'Full Nano Banana Obsidian-to-Violet editorial template with overlapping KPI strip and White/Black modes.', 29, 'Samuel Adjetey Mensah'),
  ('sculpted-3d-ui-pack', 'Components', 'Sculpted 3D Knob & Nav Pack', 'Production JSX button, U-notch bottom bar, and 10-effect animation bundle.', 19, 'Samuel Adjetey Mensah'),
  ('systems-architecture-mentorship', 'Mentorship', '1:1 Distributed Systems & RLS Review', '60-minute deep architecture and multi-tenant Supabase RLS audit session.', 120, 'Samuel Adjetey Mensah'),
  ('vira-career-agent-pack', 'AI Agents', 'VIRA Grounded Portfolio Assistant Prompt Pack', 'Deterministic + Gemini RAG templates for verified career Q&A.', 15, 'Samuel Adjetey Mensah')
on conflict (slug) do nothing;
