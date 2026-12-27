"use client";

import { useState } from "react";
import { VIRA_THEMES } from "@vira/core";
import {
  MobileTopHeader,
  ViraNavbar,
  SculptedBottomNav,
  ViraLoader,
  ViraButton,
  EditorialBanner,
} from "@vira/ui";

export default function StudioClient({ initialConfig }) {
  const [theme, setTheme] = useState(initialConfig?.active_theme || "white");
  const [navVariant, setNavVariant] = useState(initialConfig?.active_navbar || "nav-liquid-mercury-foil");
  const [loaderVariant, setLoaderVariant] = useState(initialConfig?.active_loader || "loader-vira-corner-5s");
  const [btnVariant, setBtnVariant] = useState(initialConfig?.active_button || "btn-magnetic-primary");

  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  const toggleTheme = () => setTheme((prev) => (prev === "white" ? "black" : "white"));

  const selectStyle = {
    padding: "8px 12px",
    borderRadius: 8,
    background: t.bg,
    color: t.text,
    border: `1px solid ${t.border}`,
    marginLeft: 8,
  };

  return (
    <div className="vira-page-pad" style={{ minHeight: "100vh", background: t.bg, color: t.text, transition: "background 200ms ease, color 200ms ease" }}>
      <MobileTopHeader ownerName="Portfolio Studio" current="system" theme={theme} onToggleTheme={toggleTheme} />
      <ViraNavbar variant={navVariant} current="system" theme={theme} onToggleTheme={toggleTheme} />

      <main style={{ width: "100%", margin: 0, padding: "1.5rem 24px", display: "grid", gap: "1.5rem", boxSizing: "border-box" }}>
        <section style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 20, padding: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <p style={{ color: "#A88444", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.14em", margin: 0 }}>
              VIRA · PORTFOLIO STUDIO
            </p>
            <h1 style={{ margin: "0.25rem 0 0", fontSize: "1.6rem" }}>Live Component &amp; Theme Previewer</h1>
          </div>
          <ViraButton variant="btn-editorial-outline" theme={theme} href="/system">
            ← Back to System Sidebar
          </ViraButton>
        </section>

        <section style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 20, padding: "1.5rem", display: "flex", gap: 16, flexWrap: "wrap", fontSize: "0.85rem" }}>
          <label>
            Navbar:
            <select value={navVariant} onChange={(e) => setNavVariant(e.target.value)} style={selectStyle}>
              <option value="nav-liquid-mercury-foil">Nano Banana · Liquid Mercury Foil</option>
              <option value="nav-3d-glass-deck">Nano Banana · 3D Glass Deck</option>
              <option value="nav-orbital-arc">Nano Banana · Orbital Arc</option>
              <option value="nav-notched-folder">Stitch/Subframe · Notched Folder</option>
              <option value="nav-pill-in-pill">Subframe · Pill-in-Pill</option>
            </select>
          </label>
          <label>
            Loader:
            <select value={loaderVariant} onChange={(e) => setLoaderVariant(e.target.value)} style={selectStyle}>
              <option value="loader-vira-corner-5s">Gold Corner 5s (Transparent)</option>
              <option value="loader-hairline-progress">Hairline Progress</option>
              <option value="loader-skeleton-shimmer">Skeleton Shimmer</option>
            </select>
          </label>
          <label>
            Button:
            <select value={btnVariant} onChange={(e) => setBtnVariant(e.target.value)} style={selectStyle}>
              <option value="btn-magnetic-primary">Champagne Foil Primary</option>
              <option value="btn-editorial-outline">Editorial Outline</option>
              <option value="btn-pill-elevated">Pill Elevated</option>
              <option value="btn-ghost-underline">Ghost Underline</option>
            </select>
          </label>
        </section>

        <section style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 20, padding: "1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <ViraLoader variant={loaderVariant} theme={theme} />
          <ViraButton variant={btnVariant} theme={theme}>Preview Selected Button →</ViraButton>
        </section>

        <EditorialBanner theme={theme} />
      </main>

      <SculptedBottomNav items={["Home", "Studio", "System", "Settings"]} activeItem="Studio" onOrbClick={toggleTheme} theme={theme} />
    </div>
  );
}
