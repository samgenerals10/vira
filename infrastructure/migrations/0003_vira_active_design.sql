-- VIRA Phase 2: Active Site Design Config & Nano Banana / Stitch / Subframe / Figma Catalogue

create table if not exists public.site_active_config (
  id text primary key default 'flagship',
  active_navbar text not null default 'nav-liquid-mercury-foil',
  active_loader text not null default 'loader-vira-corner-5s',
  active_button text not null default 'btn-magnetic-primary',
  active_theme text not null default 'white',
  updated_at timestamptz not null default now()
);

alter table public.site_active_config enable row level security;

create policy "site_active_config_public_read"
  on public.site_active_config for select
  using (true);

create policy "site_active_config_founder_write"
  on public.site_active_config for all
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

insert into public.site_active_config (id, active_navbar, active_loader, active_button, active_theme)
values ('flagship', 'nav-liquid-mercury-foil', 'loader-vira-corner-5s', 'btn-magnetic-primary', 'white')
on conflict (id) do nothing;

insert into public.component_catalogue (component_key, family, variant_key, semver, status, manifest) values
  ('nav-liquid-mercury-foil', 'navbar', 'nav-liquid-mercury-foil', '1.0.0', 'Active', '{"source": "Nano Banana", "supportsDayNight": true}'),
  ('nav-3d-glass-deck', 'navbar', 'nav-3d-glass-deck', '1.0.0', 'Active', '{"source": "Nano Banana", "supportsDayNight": true}'),
  ('nav-orbital-arc', 'navbar', 'nav-orbital-arc', '1.0.0', 'Active', '{"source": "Nano Banana / Stitch", "supportsDayNight": true}')
on conflict (component_key) do update set status = excluded.status, manifest = excluded.manifest;
