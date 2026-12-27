"use client";

import { useState } from "react";
import { VIRA_THEMES } from "@vira/core";
import {
  MobileTopHeader,
  ViraNavbar,
  SculptedBottomNav,
  EditorialBanner,
  CapabilitiesGrid,
  ProjectCarousel,
  PostFeed,
} from "@vira/ui";

const FEATURED_PROJECTS = [
  {
    id: "kentemesh",
    category: "SYSTEMS ARCHITECTURE",
    year: "2026",
    title: "KenteMesh — Edge Telemetry Fabric",
    summary: "Zero-copy eBPF and Raft observability mesh across 14 West African POPs.",
    metric: "1.4M events/sec · 99.99% uptime",
  },
  {
    id: "foundations-guild",
    category: "TECHNICAL EDUCATION",
    year: "2025",
    title: "Foundations Guild — Systems Curriculum",
    summary: "16-week systems engineering fellowship covering storage engines & consensus.",
    metric: "420+ engineers mentored",
  },
  {
    id: "vira-platform",
    category: "PRODUCT PLATFORM",
    year: "2026",
    title: "VIRA — Living Editorial Monograph",
    summary: "Component-driven portfolio SaaS & Founder ERP built for global professionals.",
    metric: "White/Black · Metallic Gold Foil",
  },
];

const POST_FEED = [
  {
    id: "post-1",
    tag: "RELEASE",
    publishedAt: "Today",
    title: "VIRA Phase 2: White/Black & Gold Foil Component System",
    excerpt: "Live ERP-controlled design switching across Nano Banana, Stitch, Subframe & Figma variants.",
  },
  {
    id: "post-2",
    tag: "ARCHITECTURE",
    publishedAt: "Dec 2026",
    title: "Designing Multi-Tenant RLS for Modular Portfolios",
    excerpt: "How VIRA isolates tenant workspaces, snapshots, and Founder ERP behind aal2 MFA.",
  },
];

export default function PortfolioClient({ initialConfig }) {
  const [theme, setTheme] = useState(initialConfig?.active_theme || "white");
  const [bottomTab, setBottomTab] = useState("Home");
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  const toggleTheme = () => setTheme((prev) => (prev === "white" ? "black" : "white"));

  return (
    <div className="vira-page-pad" style={{ minHeight: "100vh", background: t.bg, color: t.text, transition: "background 200ms ease, color 200ms ease" }}>
      <MobileTopHeader ownerName="Samuel Adjetey Mensah" current="portfolio" theme={theme} onToggleTheme={toggleTheme} />
      <ViraNavbar
        variant={initialConfig?.active_navbar || "nav-liquid-mercury-foil"}
        current="portfolio"
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main style={{ width: "100%", margin: 0, padding: "1.5rem 24px", display: "grid", gap: "2rem", boxSizing: "border-box" }}>
        <EditorialBanner theme={theme} />
        <CapabilitiesGrid theme={theme} />
        <ProjectCarousel projects={FEATURED_PROJECTS} theme={theme} />
        <PostFeed posts={POST_FEED} theme={theme} />

        <footer style={{ borderTop: `1px solid ${t.border}`, paddingTop: "1.25rem", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, fontSize: "0.85rem", color: t.muted }}>
          <span>VIRA · Verified Identity of Résumé and Achievement</span>
          <div style={{ display: "flex", gap: 16 }}>
            <a href="/studio" style={{ color: "#6D4AFF", textDecoration: "none", fontWeight: 700 }}>Portfolio Studio</a>
            <a href="/system" style={{ color: t.text, textDecoration: "none", fontWeight: 700 }}>VIRA System</a>
          </div>
        </footer>
      </main>

      <SculptedBottomNav
        items={["Home", "Work", "Feed", "Menu"]}
        activeItem={bottomTab}
        onSelect={setBottomTab}
        onOrbClick={toggleTheme}
        theme={theme}
      />
    </div>
  );
}
