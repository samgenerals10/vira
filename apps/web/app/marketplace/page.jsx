"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { VIRA_THEMES } from "@vira/core";
import { MobileTopHeader, ViraNavbar, SculptedBottomNav } from "@vira/ui";

const MARKETS = ["All", "Templates", "Components", "Digital Products", "Mentorship", "Courses", "AI Agents"];

export default function MarketplacePage() {
  const [theme, setTheme] = useState("white");
  const [market, setMarket] = useState("All");
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  const t = VIRA_THEMES[theme];
  const toggleTheme = () => setTheme((prev) => (prev === "white" ? "black" : "white"));

  useEffect(() => {
    fetch("/api/marketplace")
      .then((r) => r.json())
      .then((data) => setListings(data.listings || []))
      .finally(() => setLoading(false));
  }, []);

  const filtered = market === "All" ? listings : listings.filter((l) => l.category === market);

  return (
    <div className="vira-page-pad" style={{ minHeight: "100vh", background: t.bg, color: t.text }}>
      <MobileTopHeader ownerName="Creator Markets" current="explore" theme={theme} onToggleTheme={toggleTheme} />
      <ViraNavbar variant="nav-liquid-mercury-foil" current="explore" theme={theme} onToggleTheme={toggleTheme} />

      <main style={{ width: "100%", margin: 0, padding: "1.5rem 24px", display: "grid", gap: "1.5rem", boxSizing: "border-box" }}>
        <section
          style={{
            background: "radial-gradient(circle at 82% 78%, rgba(109, 74, 255, 0.72) 0%, rgba(49, 28, 128, 0.55) 38%, #09090D 78%)",
            color: "#FFFFFF",
            borderRadius: 24,
            padding: "2rem",
          }}
        >
          <p style={{ color: "#C5A46D", fontSize: "0.74rem", fontWeight: 700, letterSpacing: "0.14em", margin: "0 0 0.4rem" }}>
            VIRA VERSION 6 · 6 CREATOR MARKETPLACES
          </p>
          <h1 style={{ margin: "0 0 0.6rem", fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)" }}>VIRA Creator Storefront</h1>
          <p style={{ color: "rgba(255,255,255,0.78)", maxWidth: 640, margin: 0, fontSize: "0.94rem" }}>
            Templates, UI components, digital products, 1:1 mentorship, courses, and verified AI agents built by VIRA creators.
          </p>
        </section>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {MARKETS.map((m) => {
            const active = market === m;
            return (
              <button
                key={m}
                type="button"
                onClick={() => setMarket(m)}
                className={active ? "vira-knob-btn" : "vira-hover-item"}
                style={{
                  padding: "7px 14px",
                  borderRadius: 999,
                  border: active ? "none" : `1px solid ${t.border}`,
                  background: active ? "#6D4AFF" : t.surface,
                  color: active ? "#FFFFFF" : t.text,
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {m}
              </button>
            );
          })}
        </div>

        {loading ? (
          <p style={{ color: t.muted }}>Loading creator storefront...</p>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
            {filtered.map((item) => (
              <article key={item.id} className="vira-hover-item" style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 20, padding: "1.35rem", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                    <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "#6D4AFF" }}>{item.category.toUpperCase()}</span>
                    <span style={{ fontSize: "1rem", fontWeight: 800 }}>${item.price_usd}</span>
                  </div>
                  <h2 style={{ margin: "0 0 0.4rem", fontSize: "1.06rem" }}>{item.title}</h2>
                  <p style={{ margin: 0, fontSize: "0.85rem", color: t.muted, lineHeight: 1.5 }}>{item.summary}</p>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 10, borderTop: `1px solid ${t.border}` }}>
                  <span style={{ fontSize: "0.76rem", color: t.muted }}>By {item.seller_name}</span>
                  <Link href="/onboarding" className="vira-knob-btn" style={{ padding: "7px 14px", borderRadius: 999, textDecoration: "none", fontSize: "0.78rem", fontWeight: 700 }}>
                    Get Access →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <SculptedBottomNav items={["Home", "Explore", "System", "Menu"]} activeItem="Explore" onOrbClick={toggleTheme} theme={theme} />
    </div>
  );
}
