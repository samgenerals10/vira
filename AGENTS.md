# VIRA — Engineering & Codex Build Rules

1. **Language Standard:** JavaScript ES6+ and JSX only (TypeScript is superseded). Validate all external inputs, API payloads, events, and component manifests with **Zod**, and document public interfaces with **JSDoc**.
2. **Atomic UI Rule:** Never hardcode one-off page chrome. Navbars, Loaders, Buttons, and Sections live in `packages/ui` with multiple variants and a `component.manifest.json`.
3. **Tenant Isolation:** Every tenant-owned record carries `tenant_id` and is protected by PostgreSQL Row-Level Security (RLS) + server-side membership checks.
4. **Secrets:** Never commit `.env` files, Supabase service-role keys, Cloudinary API secrets, or Paystack keys.
5. **Vertical Slices:** Every feature change includes its user journey, Zod schema, RLS/permission check, error handling, and tests.
