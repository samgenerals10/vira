"use client";

import { useState } from "react";
import Link from "next/link";
import { VIRA_THEMES } from "@vira/core";
import { MobileTopHeader, ViraNavbar, SculptedBottomNav } from "@vira/ui";

const PROFILE_FAMILIES = [
  { name: "Engineers", desc: "Ship logs, architecture notes, and repositories." },
  { name: "Designers", desc: "Case studies, prototypes, and visual systems." },
  { name: "Educators", desc: "Syllabi, cohorts, and teaching impact." },
  { name: "Researchers", desc: "Papers, datasets, and field notes." },
  { name: "Founders", desc: "Products built, teams led, and milestones." },
  { name: "Consultants", desc: "Client outcomes, advisories, and engagements." },
];

export default function ExploreClient({ initialPlans = [], initialPortfolios = [], initialConfig }) {
  const [theme, setTheme] = useState(initialConfig?.active_theme || "white");
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  const toggleTheme = () => setTheme((prev) => (prev === "white" ? "black" : "white"));

  return (
    <div className="vira-page-pad" style={{ minHeight: "100vh", background: t.bg, color: t.text }}>
      <MobileTopHeader ownerName="VIRA Explore" current="explore" theme={theme} onToggleTheme={toggleTheme} />
      <ViraNavbar variant={initialConfig?.active_navbar || "nav-liquid-mercury-foil"} current="explore" theme={theme} onToggleTheme={toggleTheme} />

      <main style={{ width: "100%", margin: 0, padding: "2rem 24px", display: "grid", gap: "2.5rem", boxSizing: "border-box" }}>
        <section style={{ textAlign: "center", padding: "1.5rem 1rem 0.5rem", display: "grid", gap: 14, justifyItems: "center" }}>
          <h1 style={{ margin: 0, fontSize: "clamp(2rem, 4.5vw, 3rem)", fontWeight: 800, letterSpacing: "-0.025em", maxWidth: 640 }}>
            Build and share your VIRA portfolio.
          </h1>
          <p style={{ color: t.muted, maxWidth: 520, margin: 0, fontSize: "1rem", lineHeight: 1.6 }}>
            A straightforward place to organize your work, career history, and verified milestones.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", marginTop: 6 }}>
            <Link href="/onboarding" className="vira-knob-btn" style={{ padding: "12px 26px", borderRadius: 999, textDecoration: "none", fontWeight: 700, fontSize: "0.92rem" }}>
              Get Started →
            </Link>
            <Link href="/directory" style={{ padding: "12px 20px", borderRadius: 999, border: `1px solid ${t.border}`, color: t.text, textDecoration: "none", fontWeight: 600, fontSize: "0.9rem" }}>
              Browse Directory
            </Link>
          </div>
          <span style={{ fontSize: "0.78rem", color: t.muted }}>Free starter tier. Ready in 30 seconds.</span>
        </section>

        {/* Profile Families */}
        <section>
          <h2 style={{ fontSize: "1.25rem", margin: "0 0 1rem", fontWeight: 700 }}>Profile Families</h2>
          <div className="vira-cap-grid">
            {PROFILE_FAMILIES.map((fam) => (
              <article key={fam.name} className="vira-hover-item" style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 18, padding: "1.2rem" }}>
                <div style={{ fontWeight: 700, color: t.text, fontSize: "0.96rem", marginBottom: 4 }}>{fam.name}</div>
                <p style={{ margin: 0, fontSize: "0.84rem", color: t.muted, lineHeight: 1.5 }}>{fam.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Simple Pricing */}
        <section>
          <h2 style={{ fontSize: "1.25rem", margin: "0 0 1rem", fontWeight: 700 }}>Simple Pricing</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 16 }}>
            {initialPlans.map((plan) => (
              <article key={plan.key} style={{ background: t.bg, border: `1.5px solid ${plan.key === "pro" ? t.text : t.border}`, borderRadius: 20, padding: "1.4rem", display: "grid", gap: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h3 style={{ margin: 0, fontSize: "1.08rem" }}>{plan.name}</h3>
                  <span style={{ fontSize: "0.7rem", fontWeight: 700, padding: "3px 9px", borderRadius: 999, background: "#FAF9D7", color: "#111111", border: `1px solid ${t.border}` }}>{plan.badge}</span>
                </div>
                <div style={{ fontSize: "1.85rem", fontWeight: 800 }}>
                  ${plan.price_usd_monthly}<span style={{ fontSize: "0.85rem", fontWeight: 500, color: t.muted }}>/mo</span>
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: "0.84rem", color: t.muted, display: "grid", gap: 6 }}>
                  {(Array.isArray(plan.features) ? plan.features : []).map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <Link href={`/onboarding?plan=${plan.key}`} className="vira-knob-btn" style={{ textAlign: "center", padding: "10px 16px", borderRadius: 999, textDecoration: "none", fontWeight: 700, fontSize: "0.85rem" }}>
                  Choose {plan.name} →
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* Published Member Portfolios */}
        {initialPortfolios.length > 0 && (
          <section>
            <h2 style={{ fontSize: "1.25rem", margin: "0 0 1rem", fontWeight: 700 }}>Published Portfolios ({initialPortfolios.length})</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
              {initialPortfolios.map((p) => (
                <Link
                  key={p.id}
                  href={`/p/${p.slug}`}
                  className="vira-hover-item"
                  style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 18, padding: "1.2rem", textDecoration: "none", color: t.text, display: "grid", gap: 6 }}
                >
                  <span style={{ fontSize: "0.72rem", fontWeight: 700, color: t.muted }}>{p.profile_family}</span>
                  <strong style={{ fontSize: "1.02rem" }}>{p.display_name}</strong>
                  <span style={{ fontSize: "0.84rem", color: t.muted }}>{p.headline}</span>
                  <span style={{ fontSize: "0.78rem", color: "#10B981", fontWeight: 700 }}>/p/{p.slug} →</span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <SculptedBottomNav items={["Home", "Explore", "System", "Menu"]} activeItem="Explore" onOrbClick={toggleTheme} theme={theme} />
    </div>
  );
}
