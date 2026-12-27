"use client";

import { useState } from "react";
import Link from "next/link";
import { VIRA_THEMES } from "@vira/core";
import { MobileTopHeader, ViraNavbar, SculptedBottomNav, ViraButton } from "@vira/ui";

const PROFILE_FAMILIES = [
  { name: "Engineering & Tech", desc: "Systems architects, full-stack builders, ML & security engineers." },
  { name: "Design & Creative", desc: "Product designers, brand directors, and motion studios." },
  { name: "Executive & Consulting", desc: "Principals, advisors, and fractional executives." },
  { name: "Academic & Research", desc: "Researchers, fellows, and peer-reviewed monograph authors." },
  { name: "Educator & Mentor", desc: "Curriculum leads, instructors, and cohort founders." },
  { name: "Founder & Venture", desc: "Startup founders, operators, and venture builders." },
];

export default function ExploreClient({ initialPlans = [], initialPortfolios = [], initialConfig }) {
  const [theme, setTheme] = useState(initialConfig?.active_theme || "white");
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  const toggleTheme = () => setTheme((prev) => (prev === "white" ? "black" : "white"));

  return (
    <div className="vira-page-pad" style={{ minHeight: "100vh", background: t.bg, color: t.text }}>
      <MobileTopHeader ownerName="VIRA SaaS" current="explore" theme={theme} onToggleTheme={toggleTheme} />
      <ViraNavbar variant={initialConfig?.active_navbar || "nav-liquid-mercury-foil"} current="explore" theme={theme} onToggleTheme={toggleTheme} />

      <main style={{ width: "100%", margin: 0, padding: "1.5rem 24px", display: "grid", gap: "2rem", boxSizing: "border-box" }}>
        <section
          style={{
            background: "radial-gradient(circle at 82% 78%, rgba(109, 74, 255, 0.72) 0%, rgba(49, 28, 128, 0.55) 38%, #09090D 78%)",
            color: "#FFFFFF",
            borderRadius: 28,
            padding: "clamp(1.75rem, 5vw, 3.25rem)",
          }}
        >
          <p style={{ color: "#C5A46D", fontSize: "0.76rem", fontWeight: 700, letterSpacing: "0.14em", margin: "0 0 0.6rem" }}>
            VIRA VERSION 2 · MULTI-TENANT PORTFOLIO SAAS
          </p>
          <h1 style={{ margin: "0 0 0.75rem", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800 }}>
            Launch Your Verified VIRA Portfolio
          </h1>
          <p style={{ color: "rgba(255,255,255,0.8)", maxWidth: 620, margin: "0 0 1.5rem", lineHeight: 1.6 }}>
            Choose from 6 Profile Families, claim your shareable <code>/p/&lt;slug&gt;</code> URL, and manage your living credentials on VIRA.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/onboarding" className="vira-knob-btn" style={{ padding: "11px 22px", borderRadius: 999, textDecoration: "none", fontWeight: 700, fontSize: "0.9rem" }}>
              Claim Your Portfolio URL →
            </Link>
            <ViraButton variant="btn-editorial-outline" theme="black" href="/directory">
              Talent Directory
            </ViraButton>
            <ViraButton variant="btn-editorial-outline" theme="black" href="/verify">
              Trust Ledger
            </ViraButton>
            <ViraButton variant="btn-editorial-outline" theme="black" href="/marketplace">
              Creator Markets
            </ViraButton>
            <ViraButton variant="btn-editorial-outline" theme="black" href="/workspace">
              Member Workspace
            </ViraButton>
          </div>
        </section>

        {/* 6 Profile Families */}
        <section>
          <h2 style={{ fontSize: "1.3rem", margin: "0 0 1rem" }}>6 Profile Families</h2>
          <div className="vira-cap-grid">
            {PROFILE_FAMILIES.map((fam) => (
              <article key={fam.name} className="vira-hover-item" style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 18, padding: "1.15rem" }}>
                <div style={{ fontWeight: 700, color: "#6D4AFF", fontSize: "0.92rem", marginBottom: 4 }}>{fam.name}</div>
                <p style={{ margin: 0, fontSize: "0.84rem", color: t.muted, lineHeight: 1.5 }}>{fam.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* SaaS Plans */}
        <section>
          <h2 style={{ fontSize: "1.3rem", margin: "0 0 1rem" }}>Plans &amp; Paystack Billing</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 16 }}>
            {initialPlans.map((plan) => (
              <article key={plan.key} style={{ background: t.surface, border: `1.5px solid ${plan.key === "pro" ? "#6D4AFF" : t.border}`, borderRadius: 20, padding: "1.4rem", display: "grid", gap: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h3 style={{ margin: 0, fontSize: "1.1rem" }}>{plan.name}</h3>
                  <span style={{ fontSize: "0.7rem", fontWeight: 700, padding: "3px 9px", borderRadius: 999, background: "#EDE9FE", color: "#6D4AFF" }}>{plan.badge}</span>
                </div>
                <div style={{ fontSize: "1.8rem", fontWeight: 800 }}>
                  ${plan.price_usd_monthly}<span style={{ fontSize: "0.85rem", fontWeight: 500, color: t.muted }}>/mo</span>
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: "0.84rem", color: t.muted, display: "grid", gap: 6 }}>
                  {(Array.isArray(plan.features) ? plan.features : []).map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <Link href={`/onboarding?plan=${plan.key}`} className="vira-knob-btn" style={{ textAlign: "center", padding: "10px 16px", borderRadius: 999, textDecoration: "none", fontWeight: 700, fontSize: "0.85rem" }}>
                  Get Started →
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* Published Member Portfolios */}
        {initialPortfolios.length > 0 && (
          <section>
            <h2 style={{ fontSize: "1.3rem", margin: "0 0 1rem" }}>Published VIRA Portfolios ({initialPortfolios.length})</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
              {initialPortfolios.map((p) => (
                <Link
                  key={p.id}
                  href={`/p/${p.slug}`}
                  className="vira-hover-item"
                  style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 18, padding: "1.2rem", textDecoration: "none", color: t.text, display: "grid", gap: 6 }}
                >
                  <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "#6D4AFF" }}>{p.profile_family}</span>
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
