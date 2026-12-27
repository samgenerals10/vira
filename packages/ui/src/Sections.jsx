"use client";

import { useState } from "react";
import { VIRA_THEMES } from "@vira/core";
import { ViraButton } from "./Buttons";
import { ViraAnimatedLogo } from "./ViraAnimatedLogo";
import { ViraWordmark } from "./ViraWordmark";

const CAPABILITIES = [
  { icon: "◈", title: "Identity Attestation", desc: "Cryptographic proof of personhood & verified authorship." },
  { icon: "◎", title: "Credential Minting", desc: "Tamper-proof achievement & degree records." },
  { icon: "⛁", title: "Immutable Ledger", desc: "Versioned history tracking across every milestone." },
  { icon: "❖", title: "Issuer Consortia", desc: "Federated institutional & peer verification." },
  { icon: "▤", title: "Portfolio Synthesis", desc: "Dynamic résumé & monograph generation." },
  { icon: "✦", title: "Verified Achievements", desc: "Auditable skill & project outcome validation." },
];

/**
 * Nano Banana Obsidian-to-Violet Atmospheric Hero + Overlapping KPI Strip.
 * Champagne Gold (#C5A46D) is reserved strictly for the VIRA Logo & its description.
 */
export function EditorialBanner({
  kicker = "VERIFIED IDENTITY OF RÉSUMÉ AND ACHIEVEMENT",
  headline = "Verified Identity of Craft & Achievement",
  abbreviation = "An immutable cryptographic standard for professional credentials, peer reviews, and creative histories — architected for sovereign builders.",
  kpis = [
    { val: "48", label: "Verified Entries" },
    { val: "12", label: "Issuers Linked" },
    { val: "2019", label: "Record Started" },
  ],
  onHireClick,
  resumeUrl = "",
  theme = "white",
}) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;

  return (
    <div style={{ display: "grid", gap: 0 }}>
      <section
        style={{
          background:
            "radial-gradient(circle at 82% 78%, rgba(109, 74, 255, 0.72) 0%, rgba(49, 28, 128, 0.55) 38%, #09090D 78%)",
          color: "#FFFFFF",
          borderRadius: 28,
          padding: "clamp(1.75rem, 5vw, 3.5rem) clamp(1.25rem, 4vw, 3rem) clamp(3.5rem, 6vw, 4.5rem)",
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 20px 50px rgba(15, 14, 23, 0.22)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 28, flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 380px" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "5px 12px", borderRadius: 999, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.14)", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.1em", marginBottom: 16 }}>
              <span style={{ color: "#10B981" }}>●</span>
              <span>LIVE NODE</span>
            </div>

            <h1 style={{ margin: "0 0 0.9rem", fontSize: "clamp(1.9rem, 4.5vw, 3.1rem)", lineHeight: 1.08, fontWeight: 800, letterSpacing: "-0.025em", color: "#FFFFFF" }}>
              {headline}
            </h1>

            <p style={{ color: "#C5A46D", fontSize: "0.76rem", fontWeight: 700, letterSpacing: "0.12em", margin: "0 0 0.5rem" }}>
              {kicker}
            </p>
            <p style={{ color: "rgba(255,255,255,0.78)", fontSize: "0.98rem", maxWidth: 580, margin: "0 0 1.65rem", lineHeight: 1.6 }}>
              {abbreviation}
            </p>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
              <ViraButton variant="btn-magnetic-primary" theme={theme} onClick={onHireClick} href={onHireClick ? undefined : "#contact"}>
                Explore Credentials / Hire Me →
              </ViraButton>
              <ViraButton variant="btn-editorial-outline" theme="black" href={resumeUrl || "#projects"}>
                {resumeUrl ? "Download Résumé" : "View Work"}
              </ViraButton>
            </div>
          </div>

          <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <ViraAnimatedLogo size={92} theme="black" />
            <ViraWordmark height={18} theme="black" />
          </div>
        </div>
      </section>

      {/* Overlapping Floating 3-Column KPI Strip */}
      <div
        style={{
          margin: "-2.25rem auto 0",
          width: "min(780px, calc(100% - 24px))",
          background: t.bg,
          border: `1px solid ${t.border}`,
          borderRadius: 20,
          boxShadow: "0 16px 40px rgba(15, 14, 23, 0.1)",
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          zIndex: 2,
          overflow: "hidden",
        }}
      >
        {kpis.map((stat, idx) => (
          <div
            key={stat.label}
            style={{
              padding: "1.1rem 1rem",
              textAlign: "center",
              borderRight: idx < 2 ? `1px solid ${t.border}` : "none",
            }}
          >
            <div style={{ fontSize: "clamp(1.25rem, 2.5vw, 1.65rem)", fontWeight: 800, color: t.text }}>{stat.val}</div>
            <div style={{ fontSize: "0.74rem", color: t.muted, marginTop: 2 }}>{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * 6-Pillar Core Capabilities Grid (2 cols Mobile -> 3 cols Tablet/Desktop).
 */
export function CapabilitiesGrid({ theme = "white" }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  const isBlack = t.mode === "black";

  return (
    <section aria-label="Core Capabilities">
      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", color: "#6D4AFF", marginBottom: 4 }}>
          INFRASTRUCTURE // 01
        </div>
        <h2 style={{ color: t.text, fontSize: "1.3rem", margin: 0, fontWeight: 700 }}>Core Capabilities</h2>
      </div>
      <div className="vira-cap-grid">
        {CAPABILITIES.map((cap) => (
          <div
            key={cap.title}
            className="vira-hover-item"
            style={{
              background: t.surface,
              border: `1px solid ${t.border}`,
              borderRadius: 16,
              padding: "1rem",
              display: "flex",
              alignItems: "flex-start",
              gap: 12,
            }}
          >
            <span
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                background: isBlack ? "#242038" : "#EDE9FE",
                color: "#6D4AFF",
                display: "grid",
                placeItems: "center",
                fontSize: "0.95rem",
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              {cap.icon}
            </span>
            <div>
              <div style={{ fontWeight: 700, fontSize: "0.88rem", color: t.text }}>{cap.title}</div>
              <div style={{ fontSize: "0.78rem", color: t.muted, marginTop: 3, lineHeight: 1.45 }}>{cap.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/**
 * Pastel-Tinted Featured Work & Monographs Cards (Lavender / Rose / Periwinkle).
 */
export function ProjectCarousel({ projects = [], theme = "white" }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  const isBlack = t.mode === "black";
  const [activeIdx, setActiveIdx] = useState(0);

  const pastelBgs = isBlack
    ? ["#1B1730", "#2A1822", "#162032"]
    : ["#F3F0FF", "#FFF1F2", "#EFF6FF"];
  const pastelBorders = isBlack
    ? ["#312954", "#4A2438", "#233654"]
    : ["#DDD6FE", "#FECDD3", "#BFDBFE"];

  return (
    <section id="projects" aria-label="Featured Work & Monographs">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div>
          <h2 style={{ color: t.text, fontSize: "1.3rem", margin: 0, fontWeight: 700 }}>Featured Work &amp; Monographs</h2>
          <p style={{ color: t.muted, fontSize: "0.82rem", margin: "4px 0 0" }}>Verified systems, curricula, and architectural dispatches.</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <ViraButton variant="btn-icon-square" theme={theme} onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}>
            ←
          </ViraButton>
          <ViraButton variant="btn-icon-square" theme={theme} onClick={() => setActiveIdx((i) => Math.min(Math.max(0, projects.length - 1), i + 1))}>
            →
          </ViraButton>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 16,
        }}
      >
        {projects.map((p, idx) => (
          <article
            key={p.id || idx}
            onClick={() => setActiveIdx(idx)}
            className="vira-hover-item"
            style={{
              cursor: "pointer",
              background: pastelBgs[idx % pastelBgs.length],
              border: `1.5px solid ${idx === activeIdx ? "#6D4AFF" : pastelBorders[idx % pastelBorders.length]}`,
              borderRadius: 20,
              padding: "1.35rem",
              minHeight: 175,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <span style={{ color: "#6D4AFF", fontSize: "0.74rem", fontWeight: 700, letterSpacing: "0.08em" }}>
                0{idx + 1} — {p.category} · {p.year}
              </span>
              <h3 style={{ color: t.text, fontSize: "1.1rem", margin: "0.45rem 0", fontWeight: 700 }}>{p.title}</h3>
              <p style={{ color: t.muted, fontSize: "0.85rem", margin: 0, lineHeight: 1.5 }}>{p.summary}</p>
            </div>
            <div style={{ marginTop: 16, paddingTop: 10, borderTop: `1px solid ${pastelBorders[idx % pastelBorders.length]}`, fontSize: "0.78rem", color: t.text, fontWeight: 600 }}>
              {p.metric}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/**
 * Live Updates & Dispatches — Emerald live indicator dots + hairline rows.
 */
export function PostFeed({ posts = [], theme = "white" }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  return (
    <section aria-label="Live Updates & Dispatches">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <h2 style={{ color: t.text, fontSize: "1.3rem", margin: 0, fontWeight: 700 }}>Live Updates &amp; Dispatches</h2>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "#10B981", fontSize: "0.74rem", fontWeight: 700, letterSpacing: "0.08em" }}>
          <span>●</span>
          <span>LIVE FEED</span>
        </span>
      </div>

      <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 18, overflow: "hidden" }}>
        {posts.map((post, idx) => (
          <article
            key={post.id || idx}
            style={{
              padding: "1rem 1.35rem",
              borderBottom: idx < posts.length - 1 ? `1px solid ${t.border}` : "none",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: 16,
            }}
          >
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <span style={{ color: "#10B981", fontSize: "0.75rem", marginTop: 4 }}>●</span>
              <div>
                <h3 style={{ color: t.text, fontSize: "0.95rem", margin: "0 0 0.25rem", fontWeight: 700 }}>
                  {post.tag}: {post.title}
                </h3>
                <p style={{ color: t.muted, fontSize: "0.84rem", margin: 0, lineHeight: 1.5 }}>{post.excerpt}</p>
              </div>
            </div>
            <span style={{ fontSize: "0.76rem", color: t.muted, whiteSpace: "nowrap", flexShrink: 0 }}>{post.publishedAt}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

/**
 * Experience Timeline — Chronological verified career milestones.
 */
export function ExperienceTimeline({ experiences = [], theme = "white" }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  if (!experiences.length) return null;

  return (
    <section aria-label="Experience Timeline">
      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", color: "#6D4AFF", marginBottom: 4 }}>
          CAREER LEDGER // 02
        </div>
        <h2 style={{ color: t.text, fontSize: "1.3rem", margin: 0, fontWeight: 700 }}>Experience Timeline</h2>
      </div>
      <div style={{ display: "grid", gap: 12 }}>
        {experiences.map((exp, idx) => (
          <article
            key={exp.id || idx}
            className="vira-hover-item"
            style={{
              background: t.surface,
              border: `1px solid ${t.border}`,
              borderLeft: "3px solid #6D4AFF",
              borderRadius: 16,
              padding: "1.1rem 1.35rem",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <div style={{ flex: "1 1 320px" }}>
              <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "#6D4AFF" }}>{exp.organisation}</div>
              <h3 style={{ margin: "0.25rem 0", fontSize: "1rem", color: t.text, fontWeight: 700 }}>{exp.role}</h3>
              <p style={{ margin: 0, fontSize: "0.85rem", color: t.muted, lineHeight: 1.5 }}>{exp.summary}</p>
            </div>
            <span style={{ fontSize: "0.78rem", fontWeight: 600, color: t.muted, whiteSpace: "nowrap" }}>{exp.period}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

/**
 * Education & Credibility — Verified institutional & peer credentials.
 */
export function EducationCredibilityGrid({ credentials = [], theme = "white" }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  const isBlack = t.mode === "black";
  if (!credentials.length) return null;

  return (
    <section aria-label="Education & Credibility">
      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", color: "#6D4AFF", marginBottom: 4 }}>
          ATTESTATIONS // 03
        </div>
        <h2 style={{ color: t.text, fontSize: "1.3rem", margin: 0, fontWeight: 700 }}>Education &amp; Credibility</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
        {credentials.map((c, idx) => (
          <article
            key={c.id || idx}
            className="vira-hover-item"
            style={{
              background: t.surface,
              border: `1px solid ${t.border}`,
              borderRadius: 16,
              padding: "1.1rem 1.25rem",
              display: "grid",
              gap: 6,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "0.72rem", fontWeight: 700, color: t.muted }}>{c.issuer} · {c.year}</span>
              <span style={{ fontSize: "0.68rem", fontWeight: 700, padding: "2px 8px", borderRadius: 999, background: isBlack ? "#1E1C2E" : "#EDE9FE", color: "#6D4AFF" }}>
                {c.badge || "VERIFIED"}
              </span>
            </div>
            <h3 style={{ margin: 0, fontSize: "0.95rem", color: t.text, fontWeight: 700 }}>{c.title}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}

/**
 * Services & Advisory Offerings — Direct Hire Me triggers.
 */
export function ServicesGrid({ onSelectService, theme = "white" }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  const services = [
    { scope: "Advisory / Architecture", title: "Systems & Cloud Architecture", desc: "Distributed consensus, multi-tenant RLS, and resilience audits." },
    { scope: "Full-Stack Engineering", title: "Product & Platform Build", desc: "End-to-end Next.js, Supabase, and edge-native SaaS delivery." },
    { scope: "Speaking / Teaching", title: "Engineering Workshops & Talks", desc: "Hands-on curricula for teams and technical fellowships." },
  ];

  return (
    <section aria-label="Services & Advisory">
      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", color: "#6D4AFF", marginBottom: 4 }}>
          ENGAGEMENTS // 04
        </div>
        <h2 style={{ color: t.text, fontSize: "1.3rem", margin: 0, fontWeight: 700 }}>Services &amp; Advisory</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 14 }}>
        {services.map((svc) => (
          <article
            key={svc.title}
            className="vira-hover-item"
            style={{
              background: t.surface,
              border: `1px solid ${t.border}`,
              borderRadius: 18,
              padding: "1.2rem 1.35rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 14,
            }}
          >
            <div>
              <h3 style={{ margin: "0 0 0.4rem", fontSize: "1rem", color: t.text, fontWeight: 700 }}>{svc.title}</h3>
              <p style={{ margin: 0, fontSize: "0.85rem", color: t.muted, lineHeight: 1.5 }}>{svc.desc}</p>
            </div>
            <div>
              <ViraButton variant="btn-editorial-outline" theme={theme} onClick={() => onSelectService?.(svc.scope)}>
                Inquire →
              </ViraButton>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
