import { requireFounderErpSession } from "../../lib/auth/erp-guard";
import ErpConsole from "./ErpConsole";

export const dynamic = "force-dynamic";

export default async function ErpPage() {
  const gate = await requireFounderErpSession();

  if (!gate.ok) {
    return (
      <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "2rem" }}>
        <section style={{ maxWidth: 520, background: "#171717", border: "1px solid #2C2C2C", borderRadius: 12, padding: "2rem", textAlign: "center" }}>
          <p style={{ color: "#C5A46D", letterSpacing: "0.16em", fontSize: "0.8rem", margin: 0 }}>
            VIRA · ACCESS DENIED ({gate.status})
          </p>
          <h1 style={{ fontSize: "1.6rem", margin: "0.5rem 0" }}>Management ERP Protected</h1>
          <p style={{ color: "#858585", fontSize: "0.95rem" }}>{gate.reason}</p>
          <a
            href="/login"
            style={{
              display: "inline-block",
              marginTop: "1rem",
              padding: "10px 18px",
              background: "#C5A46D",
              color: "#0A0A0A",
              fontWeight: 700,
              borderRadius: 8,
              textDecoration: "none",
            }}
          >
            Sign In / Verify MFA
          </a>
        </section>
      </main>
    );
  }

  const { supabase, user, aal } = gate;
  const [{ data: features }, { data: tenants }, { data: catalogue }, { data: audits }, { data: activeConfig }] = await Promise.all([
    supabase.from("features").select("*").order("key"),
    supabase.from("tenants").select("*").order("created_at", { ascending: false }),
    supabase.from("component_catalogue").select("*").order("family"),
    supabase.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(25),
    supabase.from("site_active_config").select("*").eq("id", "flagship").maybeSingle(),
  ]);

  return (
    <ErpConsole
      founderEmail={user.email}
      aal={aal}
      initialFeatures={features || []}
      initialTenants={tenants || []}
      initialCatalogue={catalogue || []}
      initialAudits={audits || []}
      initialConfig={activeConfig || { active_navbar: "nav-liquid-mercury-foil", active_loader: "loader-vira-corner-5s", active_button: "btn-magnetic-primary", active_theme: "white" }}
    />
  );
}
