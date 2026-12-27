import { requireFounderErpSession } from "../../lib/auth/erp-guard";
import SystemConsole from "./SystemConsole";

export const dynamic = "force-dynamic";

export default async function SystemPage() {
  const gate = await requireFounderErpSession();

  if (!gate.ok) {
    return (
      <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "2rem" }}>
        <section style={{ maxWidth: 520, background: "#F7F6F3", border: "1px solid #E3DDD2", borderRadius: 20, padding: "2rem", textAlign: "center" }}>
          <p style={{ color: "#A88444", letterSpacing: "0.16em", fontSize: "0.8rem", fontWeight: 700, margin: 0 }}>
            VIRA SYSTEM · ACCESS DENIED ({gate.status})
          </p>
          <h1 style={{ fontSize: "1.6rem", margin: "0.5rem 0", color: "#0A0A0A" }}>Management System Protected</h1>
          <p style={{ color: "#5A564E", fontSize: "0.95rem" }}>{gate.reason}</p>
          <a
            href="/login"
            className="vira-gold-foil"
            style={{
              display: "inline-block",
              marginTop: "1rem",
              padding: "10px 18px",
              color: "#0A0A0A",
              fontWeight: 700,
              borderRadius: 10,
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
  const [{ data: features }, { data: tenants }, { data: catalogue }, { data: audits }, { data: activeConfig }, { data: inquiries }, { data: credentials }, { data: deals }] = await Promise.all([
    supabase.from("features").select("*").order("key"),
    supabase.from("tenants").select("*").order("created_at", { ascending: false }),
    supabase.from("component_catalogue").select("*").order("family"),
    supabase.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(25),
    supabase.from("site_active_config").select("*").eq("id", "flagship").maybeSingle(),
    supabase.from("portfolio_inquiries").select("*").order("created_at", { ascending: false }).limit(50),
    supabase.from("verified_credentials").select("*").order("created_at", { ascending: false }).limit(50),
    supabase.from("crm_deals").select("*").order("updated_at", { ascending: false }).limit(50),
  ]);

  return (
    <SystemConsole
      founderEmail={user.email}
      founderId={user.id}
      aal={aal}
      initialFeatures={features || []}
      initialTenants={tenants || []}
      initialCatalogue={catalogue || []}
      initialAudits={audits || []}
      initialInquiries={inquiries || []}
      initialCredentials={credentials || []}
      initialDeals={deals || []}
      initialConfig={activeConfig || { active_navbar: "nav-liquid-mercury-foil", active_loader: "loader-vira-corner-5s", active_button: "btn-magnetic-primary", active_theme: "white", active_effect: "effect-none" }}
    />
  );
}
