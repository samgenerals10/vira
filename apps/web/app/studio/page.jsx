"use client";

import { useState } from "react";
import { VIRA_THEMES } from "@vira/core";
import {
  SurfaceSwitcherBar,
  ViraNavbar,
  ViraLoader,
  ViraButton,
  ThemeToggle,
  EditorialBanner,
} from "@vira/ui";

export default function StudioPage() {
  const [theme, setTheme] = useState("night");
  const [navVariant, setNavVariant] = useState("nav-notched-folder");
  const [loaderVariant, setLoaderVariant] = useState("loader-vira-corner-5s");
  const [btnVariant, setBtnVariant] = useState("btn-magnetic-primary");
  const [activeTab, setActiveTab] = useState("Overview");

  const t = VIRA_THEMES[theme];
  const toggleTheme = () => setTheme((prev) => (prev === "night" ? "day" : "night"));

  const selectStyle = {
    padding: "8px 12px",
    borderRadius: 8,
    background: t.bg,
    color: t.text,
    border: `1px solid ${t.border}`,
    marginLeft: 8,
  };

  return (
    <div style={{ minHeight: "100vh", background: t.bg, color: t.text }}>
      <SurfaceSwitcherBar current="studio" theme={theme} onToggleTheme={toggleTheme} />
      <ViraNavbar
        variant={navVariant}
        tabs={["Overview", "Projects", "Feed", "Timeline"]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        theme={theme}
      />

      <main style={{ maxWidth: 1040, margin: "0 auto", padding: "2rem 1.25rem", display: "grid", gap: "1.5rem" }}>
        <section style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 16, padding: "1.5rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <div>
              <p style={{ color: t.gold, fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.14em", margin: 0 }}>
                VIRA · PORTFOLIO STUDIO
              </p>
              <h1 style={{ margin: "0.25rem 0 0", fontSize: "1.6rem" }}>Live Component &amp; Theme Swapper</h1>
            </div>
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
          </div>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: "1.25rem", fontSize: "0.85rem" }}>
            <label>
              Navbar:
              <select value={navVariant} onChange={(e) => setNavVariant(e.target.value)} style={selectStyle}>
                <option value="nav-notched-folder">Notched Folder Tab</option>
                <option value="nav-liquid-glass">Liquid Glass</option>
                <option value="nav-pill-in-pill">Pill-in-Pill</option>
              </select>
            </label>
            <label>
              Loader:
              <select value={loaderVariant} onChange={(e) => setLoaderVariant(e.target.value)} style={selectStyle}>
                <option value="loader-vira-corner-5s">Gold Corner 5s</option>
                <option value="loader-hairline-progress">Hairline Progress</option>
                <option value="loader-skeleton-shimmer">Skeleton Shimmer</option>
              </select>
            </label>
            <label>
              Button:
              <select value={btnVariant} onChange={(e) => setBtnVariant(e.target.value)} style={selectStyle}>
                <option value="btn-magnetic-primary">Magnetic Primary</option>
                <option value="btn-editorial-outline">Editorial Outline</option>
                <option value="btn-pill-elevated">Pill Elevated</option>
                <option value="btn-ghost-underline">Ghost Underline</option>
              </select>
            </label>
          </div>
        </section>

        <section style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 16, padding: "1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <ViraLoader variant={loaderVariant} theme={theme} />
          <ViraButton variant={btnVariant} theme={theme}>Preview Selected Button →</ViraButton>
        </section>

        <EditorialBanner theme={theme} />
      </main>
    </div>
  );
}
