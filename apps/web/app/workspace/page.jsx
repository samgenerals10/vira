"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { VIRA_THEMES } from "@vira/core";
import { MobileTopHeader, ViraNavbar, SculptedBottomNav } from "@vira/ui";

export default function MemberWorkspacePage() {
  const [theme, setTheme] = useState("white");
  const [portfolios, setPortfolios] = useState([]);
  const [selected, setSelected] = useState(null);
  const [credForm, setCredForm] = useState({ subject_name: "", title: "", issuer_name: "", issued_year: "2026" });
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(true);

  const t = VIRA_THEMES[theme];
  const toggleTheme = () => setTheme((prev) => (prev === "white" ? "black" : "white"));

  useEffect(() => {
    fetch("/api/saas/portfolio")
      .then((r) => r.json())
      .then((data) => {
        const list = data.portfolios || [];
        setPortfolios(list);
        if (list.length > 0) setSelected(list[0]);
      })
      .finally(() => setLoading(false));
  }, []);

  const inputStyle = {
    width: "100%",
    padding: "9px 12px",
    borderRadius: 10,
    background: t.bg,
    color: t.text,
    border: `1px solid ${t.border}`,
    boxSizing: "border-box",
    fontSize: "0.88rem",
  };

  async function savePortfolio(e) {
    e.preventDefault();
    if (!selected) return;
    setMsg("Saving portfolio...");
    const res = await fetch("/api/saas/portfolio", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: selected.id,
        display_name: selected.display_name,
        headline: selected.headline,
        bio: selected.bio,
        theme: selected.theme,
        custom_domain: selected.custom_domain || "",
      }),
    });
    const data = await res.json();
    setMsg(res.ok ? `Saved! View live at /p/${selected.slug}` : `Error: ${data.error}`);
  }

  async function upgradePlan(planKey) {
    if (!selected) return;
    setMsg(`Starting Paystack ${planKey.toUpperCase()} checkout...`);
    const res = await fetch("/api/saas/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan_key: planKey, tenant_id: selected.tenant_id }),
    });
    const data = await res.json();
    if (!res.ok) return setMsg(`Error: ${data.error}`);
    if (data.authorization_url) {
      window.location.href = data.authorization_url;
    } else {
      setMsg(data.message || `Checkout reference ${data.reference} created.`);
    }
  }

  async function submitCredential(e) {
    e.preventDefault();
    setMsg("Submitting credential claim...");
    const res = await fetch("/api/credentials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        portfolio_slug: selected?.slug || "flagship",
        ...credForm,
      }),
    });
    const data = await res.json();
    if (!res.ok) return setMsg(`Error: ${data.error}`);
    setCredForm({ subject_name: "", title: "", issuer_name: "", issued_year: "2026" });
    setMsg(`Credential submitted with hash ${data.credential.credential_hash} (pending verification).`);
  }

  return (
    <div className="vira-page-pad" style={{ minHeight: "100vh", background: t.bg, color: t.text }}>
      <MobileTopHeader ownerName="Member Workspace" current="explore" theme={theme} onToggleTheme={toggleTheme} />
      <ViraNavbar variant="nav-liquid-mercury-foil" current="explore" theme={theme} onToggleTheme={toggleTheme} />

      <main style={{ maxWidth: 920, margin: "0 auto", padding: "1.75rem 24px", display: "grid", gap: "1.5rem" }}>
        <section style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 20, padding: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <p style={{ color: "#6D4AFF", fontSize: "0.74rem", fontWeight: 700, letterSpacing: "0.14em", margin: 0 }}>
              VIRA MEMBER WORKSPACE
            </p>
            <h1 style={{ margin: "0.25rem 0 0", fontSize: "1.5rem" }}>Manage Your Portfolio &amp; Credentials</h1>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <Link href="/verify" style={{ padding: "8px 14px", borderRadius: 999, border: `1px solid ${t.border}`, color: t.text, textDecoration: "none", fontWeight: 600, fontSize: "0.84rem" }}>
              Trust Ledger →
            </Link>
            <Link href="/onboarding" className="vira-knob-btn" style={{ padding: "8px 16px", borderRadius: 999, textDecoration: "none", fontWeight: 700, fontSize: "0.84rem" }}>
              + New Portfolio
            </Link>
          </div>
        </section>

        {msg && (
          <div style={{ padding: "12px 16px", borderRadius: 14, background: t.surface, border: `1.5px solid ${t.gold}`, fontWeight: 600, fontSize: "0.88rem" }}>
            {msg}
          </div>
        )}

        {loading ? (
          <p style={{ color: t.muted }}>Loading your workspace...</p>
        ) : portfolios.length === 0 ? (
          <section style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 20, padding: "1.75rem" }}>
            <h2 style={{ margin: "0 0 0.5rem" }}>No SaaS Portfolio Yet</h2>
            <p style={{ color: t.muted, margin: "0 0 1rem" }}>Sign in at /login and claim your shareable /p/&lt;slug&gt; URL in 30 seconds.</p>
            <Link href="/onboarding" className="vira-knob-btn" style={{ display: "inline-block", padding: "10px 20px", borderRadius: 999, textDecoration: "none", fontWeight: 700 }}>
              Launch Onboarding →
            </Link>
          </section>
        ) : (
          selected && (
            <>
              <section style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 20, padding: "1.5rem", display: "grid", gap: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                  <h2 style={{ margin: 0, fontSize: "1.15rem" }}>Editing: /p/{selected.slug} ({selected.plan_key.toUpperCase()})</h2>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button type="button" onClick={() => upgradePlan("pro")} className="vira-knob-btn" style={{ padding: "7px 14px", borderRadius: 999, border: "none", fontWeight: 700, fontSize: "0.8rem", cursor: "pointer" }}>
                      Upgrade Pro ($19)
                    </button>
                    <Link href={`/p/${selected.slug}`} style={{ padding: "7px 14px", borderRadius: 999, border: `1px solid ${t.border}`, color: t.text, textDecoration: "none", fontWeight: 600, fontSize: "0.8rem" }}>
                      View Live →
                    </Link>
                  </div>
                </div>
                <form onSubmit={savePortfolio} style={{ display: "grid", gap: 12 }}>
                  <input style={inputStyle} value={selected.display_name} onChange={(e) => setSelected({ ...selected, display_name: e.target.value })} placeholder="Display Name" />
                  <input style={inputStyle} value={selected.headline} onChange={(e) => setSelected({ ...selected, headline: e.target.value })} placeholder="Headline" />
                  <textarea rows={3} style={inputStyle} value={selected.bio} onChange={(e) => setSelected({ ...selected, bio: e.target.value })} placeholder="Bio" />
                  <input style={inputStyle} value={selected.custom_domain || ""} onChange={(e) => setSelected({ ...selected, custom_domain: e.target.value })} placeholder="Custom Domain (Pro/Studio, e.g. portfolio.example.com)" />
                  <div>
                    <button type="submit" className="vira-knob-btn" style={{ padding: "10px 20px", borderRadius: 999, border: "none", fontWeight: 700, cursor: "pointer" }}>
                      Save Changes
                    </button>
                  </div>
                </form>
              </section>

              <section style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 20, padding: "1.5rem", display: "grid", gap: 12 }}>
                <h2 style={{ margin: 0, fontSize: "1.15rem" }}>Submit Credential for Cryptographic Verification</h2>
                <form onSubmit={submitCredential} style={{ display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
                  <input required placeholder="Subject Name" style={inputStyle} value={credForm.subject_name} onChange={(e) => setCredForm({ ...credForm, subject_name: e.target.value })} />
                  <input required placeholder="Credential Title" style={inputStyle} value={credForm.title} onChange={(e) => setCredForm({ ...credForm, title: e.target.value })} />
                  <input required placeholder="Issuer Name" style={inputStyle} value={credForm.issuer_name} onChange={(e) => setCredForm({ ...credForm, issuer_name: e.target.value })} />
                  <input required placeholder="Year" style={inputStyle} value={credForm.issued_year} onChange={(e) => setCredForm({ ...credForm, issued_year: e.target.value })} />
                  <div style={{ gridColumn: "1 / -1" }}>
                    <button type="submit" className="vira-knob-btn" style={{ padding: "10px 20px", borderRadius: 999, border: "none", fontWeight: 700, cursor: "pointer" }}>
                      Mint &amp; Submit Credential →
                    </button>
                  </div>
                </form>
              </section>
            </>
          )
        )}
      </main>

      <SculptedBottomNav items={["Home", "Explore", "System", "Menu"]} activeItem="Explore" onOrbClick={toggleTheme} theme={theme} />
    </div>
  );
}
