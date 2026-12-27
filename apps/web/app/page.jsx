"use client";

import { useState } from "react";
import { VIRA_THEMES } from "@vira/core";
import {
  SurfaceSwitcherBar,
  MobileTopHeader,
  ViraNavbar,
  SculptedBottomNav,
  EditorialBanner,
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
    metric: "Day/Night · Mobile-First UI",
  },
];

const POST_FEED = [
  {
    id: "post-1",
    tag: "RELEASE",
    publishedAt: "Today",
    title: "VIRA Phase 2: Day/Night & Sculpted Mobile-First UI",
    excerpt: "Launched multi-variant notched tabs, floating gold-orb bottom dock, carousels, and live post feed.",
  },
  {
    id: "post-2",
    tag: "ARCHITECTURE",
    publishedAt: "Dec 2026",
    title: "Designing Multi-Tenant RLS for Modular Portfolios",
    excerpt: "How VIRA isolates tenant workspaces, snapshots, and Founder ERP behind aal2 MFA.",
  },
];

export default function HomePage() {
  const [theme, setTheme] = useState("night");
  const [activeTab, setActiveTab] = useState("Overview");
  const [bottomTab, setBottomTab] = useState("Home");
  const t = VIRA_THEMES[theme];
  const toggleTheme = () => setTheme((prev) => (prev === "night" ? "day" : "night"));

  return (
    <div style={{ minHeight: "100vh", background: t.bg, color: t.text, paddingBottom: 110, transition: "background 200ms ease, color 200ms ease" }}>
      <SurfaceSwitcherBar current="portfolio" theme={theme} onToggleTheme={toggleTheme} />
      <MobileTopHeader ownerName="Samuel Adjetey Mensah" theme={theme} />
      <ViraNavbar
        variant="nav-notched-folder"
        tabs={["Overview", "Projects", "Feed", "Timeline"]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        theme={theme}
      />

      <main style={{ maxWidth: 1120, margin: "0 auto", padding: "1.5rem 1.25rem", display: "grid", gap: "2rem" }}>
        <EditorialBanner theme={theme} />
        <ProjectCarousel projects={FEATURED_PROJECTS} theme={theme} />
        <PostFeed posts={POST_FEED} theme={theme} />

        <footer style={{ borderTop: `1px solid ${t.border}`, paddingTop: "1.25rem", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, fontSize: "0.85rem", color: t.muted }}>
          <span>VIRA · Your identity. Beyond a résumé.</span>
          <div style={{ display: "flex", gap: 16 }}>
            <a href="/studio" style={{ color: t.gold, textDecoration: "none", fontWeight: 600 }}>Open Studio</a>
            <a href="/erp" style={{ color: t.text, textDecoration: "none", fontWeight: 600 }}>Founder ERP</a>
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
