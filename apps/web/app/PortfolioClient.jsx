"use client";

import { useState } from "react";
import { VIRA_THEMES } from "@vira/core";
import { ViraEffectLayer } from "@vira/animation";
import {
  MobileTopHeader,
  ViraNavbar,
  SculptedBottomNav,
  EditorialBanner,
  CapabilitiesGrid,
  ProjectCarousel,
  ExperienceTimeline,
  EducationCredibilityGrid,
  ServicesGrid,
  PostFeed,
  ViraButton,
  AssistantWidget,
} from "@vira/ui";

const FALLBACK_PROJECTS = [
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
    id: "vira-monograph",
    category: "PRODUCT PLATFORM",
    year: "2026",
    title: "VIRA — Living Editorial Monograph",
    summary: "Component-driven portfolio SaaS & Founder System built for global professionals.",
    metric: "Verified Identity · Phase 2",
  },
];

const FALLBACK_DISPATCHES = [
  {
    id: "d1",
    tag: "RELEASE",
    title: "VIRA Phase 2: Live Supabase Portfolio & Studio Publishing",
    excerpt: "Portfolio projects, dispatches, and Hire Me inquiries now persist directly in Supabase PostgreSQL.",
    publishedAt: "Today",
  },
  {
    id: "d2",
    tag: "ARCHITECTURE",
    title: "Designing Multi-Tenant RLS for Modular Portfolios",
    excerpt: "How VIRA isolates tenant workspaces, snapshots, and Founder System controls behind aal2 MFA.",
    publishedAt: "Dec 2026",
  },
];

export default function PortfolioClient({
  initialConfig,
  initialProfile,
  initialProjects,
  initialDispatches,
  initialExperiences = [],
  initialCredentials = [],
}) {
  const [theme, setTheme] = useState(initialConfig?.active_theme || "white");
  const [bottomTab, setBottomTab] = useState("Home");
  const [hireOpen, setHireOpen] = useState(false);
  const [inquiry, setInquiry] = useState({ sender_name: "", sender_email: "", scope: "Advisory / Architecture", message: "" });
  const [inquiryStatus, setInquiryStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  const toggleTheme = () => setTheme((prev) => (prev === "white" ? "black" : "white"));

  const projects = initialProjects?.length ? initialProjects : FALLBACK_PROJECTS;
  const posts = initialDispatches?.length
    ? initialDispatches.map((d) => ({
        id: d.id,
        tag: d.tag,
        title: d.title,
        excerpt: d.excerpt,
        publishedAt: d.published_label || "Today",
      }))
    : FALLBACK_DISPATCHES;

  const kpis = [
    { val: String(initialProfile?.verified_entries_count ?? 48), label: "Verified Entries" },
    { val: String(initialProfile?.issuers_count ?? 12), label: "Issuers Linked" },
    { val: String(initialProfile?.record_started_year || "2019"), label: "Record Started" },
  ];

  async function submitInquiry(e) {
    e.preventDefault();
    setSubmitting(true);
    setInquiryStatus("");
    try {
      const res = await fetch("/api/portfolio/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inquiry),
      });
      const data = await res.json();
      if (!res.ok) {
        setInquiryStatus(data.error || "Could not send inquiry.");
      } else {
        setInquiryStatus("Inquiry received! Samuel will respond shortly.");
        setInquiry({ sender_name: "", sender_email: "", scope: "Advisory / Architecture", message: "" });
      }
    } catch (err) {
      setInquiryStatus(`Network error: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  }

  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 10,
    background: t.bg,
    color: t.text,
    border: `1px solid ${t.border}`,
    boxSizing: "border-box",
    fontSize: "0.9rem",
  };

  return (
    <div className="vira-page-pad" style={{ minHeight: "100vh", background: t.bg, color: t.text, transition: "background 200ms ease, color 200ms ease" }}>
      <ViraEffectLayer effectKey={initialConfig?.active_effect || "effect-none"} active={true} />
      <MobileTopHeader
        ownerName={initialProfile?.owner_name || "Samuel Adjetey Mensah"}
        current="portfolio"
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <ViraNavbar
        variant={initialConfig?.active_navbar || "nav-liquid-mercury-foil"}
        current="portfolio"
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main style={{ width: "100%", margin: 0, padding: "1.5rem 24px", display: "grid", gap: "2rem", boxSizing: "border-box" }}>
        <EditorialBanner
          kicker={initialProfile?.kicker}
          headline={initialProfile?.headline}
          abbreviation={initialProfile?.bio}
          kpis={kpis}
          resumeUrl={initialProfile?.resume_url}
          onHireClick={() => setHireOpen((prev) => !prev)}
          theme={theme}
        />

        {hireOpen && (
          <section
            id="contact"
            style={{
              background: t.surface,
              border: `1.5px solid ${t.gold}`,
              borderRadius: 20,
              padding: "1.5rem",
              display: "grid",
              gap: 14,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <h2 style={{ margin: 0, fontSize: "1.2rem" }}>Commission / Hire Samuel</h2>
                <p style={{ margin: "4px 0 0", fontSize: "0.85rem", color: t.muted }}>
                  Direct inquiry persisted to VIRA System.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setHireOpen(false)}
                style={{ background: "none", border: "none", color: t.muted, fontSize: "1.1rem", cursor: "pointer" }}
              >
                ✕
              </button>
            </div>

            <form onSubmit={submitInquiry} style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
              <input
                required
                placeholder="Your Name"
                value={inquiry.sender_name}
                onChange={(e) => setInquiry({ ...inquiry, sender_name: e.target.value })}
                style={inputStyle}
              />
              <input
                required
                type="email"
                placeholder="Your Email"
                value={inquiry.sender_email}
                onChange={(e) => setInquiry({ ...inquiry, sender_email: e.target.value })}
                style={inputStyle}
              />
              <select
                value={inquiry.scope}
                onChange={(e) => setInquiry({ ...inquiry, scope: e.target.value })}
                style={inputStyle}
              >
                <option value="Advisory / Architecture">Advisory / Architecture</option>
                <option value="Full-Stack Engineering">Full-Stack Engineering</option>
                <option value="Speaking / Teaching">Speaking / Teaching</option>
              </select>
              <textarea
                required
                rows={3}
                placeholder="Tell Samuel about your project or timeline (min 10 chars)..."
                value={inquiry.message}
                onChange={(e) => setInquiry({ ...inquiry, message: e.target.value })}
                style={{ ...inputStyle, gridColumn: "1 / -1" }}
              />
              <div style={{ gridColumn: "1 / -1", display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
                <button
                  type="submit"
                  disabled={submitting}
                  className="vira-knob-btn"
                  style={{ padding: "10px 22px", borderRadius: 999, border: "none", fontWeight: 700, cursor: "pointer" }}
                >
                  {submitting ? "Sending..." : "Send Inquiry →"}
                </button>
                {inquiryStatus && <span style={{ fontSize: "0.86rem", fontWeight: 600, color: t.gold }}>{inquiryStatus}</span>}
              </div>
            </form>
          </section>
        )}

        <CapabilitiesGrid theme={theme} />
        <ProjectCarousel projects={projects} theme={theme} />
        <ExperienceTimeline experiences={initialExperiences} theme={theme} />
        <EducationCredibilityGrid credentials={initialCredentials} theme={theme} />
        <ServicesGrid
          theme={theme}
          onSelectService={(scope) => {
            setInquiry((prev) => ({ ...prev, scope }));
            setHireOpen(true);
          }}
        />
        <PostFeed posts={posts} theme={theme} />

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
      <AssistantWidget ownerName={initialProfile?.owner_name || "Samuel Adjetey Mensah"} slug="flagship" theme={theme} />
    </div>
  );
}
