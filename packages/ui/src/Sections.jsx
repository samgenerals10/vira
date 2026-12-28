"use client";

import { useState } from "react";
import { VIRA_THEMES } from "@vira/core";
import { ViraButton } from "./Buttons";
import { ViraAnimatedLogo } from "./ViraAnimatedLogo";
import { ViraWordmark } from "./ViraWordmark";

/**
 * Clean Editorial Hero (Nano Banana & Subframe Approved).
 * Champagne Gold (#C5A46D) is reserved strictly for the VIRA logo & description.
 */
export function EditorialBanner({
  kicker = "ENGINEER · EDUCATOR · BUILDER",
  headline = "Samuel Adjetey Mensah",
  abbreviation = "I build dependable software, mentor engineers, and craft tools that help people share real work.",
  onHireClick,
  resumeUrl = "",
  theme = "white",
}) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  const isBlack = t.mode === "black";

  return (
    <section
      style={{
        background: t.surface,
        border: `1px solid ${t.border}`,
        borderRadius: 24,
        padding: "clamp(1.75rem, 4.5vw, 3rem)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 28,
        flexWrap: "wrap",
      }}
    >
      <div style={{ flex: "1 1 380px" }}>
        <p style={{ color: t.muted, fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.1em", margin: "0 0 0.6rem" }}>
          {kicker}
        </p>
        <h1 style={{ margin: "0 0 0.85rem", fontSize: "clamp(2rem, 4.5vw, 3.1rem)", lineHeight: 1.08, fontWeight: 800, letterSpacing: "-0.025em", color: t.text }}>
          {headline}
        </h1>
        <p style={{ color: t.muted, fontSize: "1rem", maxWidth: 540, margin: "0 0 1.65rem", lineHeight: 1.6 }}>
          {abbreviation}
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <ViraButton variant="btn-magnetic-primary" theme={theme} onClick={onHireClick} href={onHireClick ? undefined : "#contact"}>
            Hire Me →
          </ViraButton>
          <ViraButton variant="btn-editorial-outline" theme={theme} href={resumeUrl || "#projects"}>
            {resumeUrl ? "Download Résumé" : "Selected Work"}
          </ViraButton>
        </div>
      </div>

      <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, padding: "1rem 1.5rem", borderRadius: 20, background: t.bg, border: `1px solid ${t.border}` }}>
        <ViraAnimatedLogo size={82} theme={theme} />
        <ViraWordmark height={16} theme={theme} />
        <span style={{ fontSize: "0.68rem", color: isBlack ? "#C5A46D" : "#6E5A36", fontWeight: 600 }}>
          Verified Identity of Résumé and Achievement
        </span>
      </div>
    </section>
  );
}

/**
 * Selected Work — Stacked Card Deck ("Pallets, one on top of the other").
 * Hovering fans the deck open; clicking any card opens the full project view.
 */
export function ProjectCarousel({ projects = [], theme = "white" }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  const isBlack = t.mode === "black";
  const [hovered, setHovered] = useState(false);
  const [openedProject, setOpenedProject] = useState(null);

  const badgeColors = [
    { bg: isBlack ? "#2D2518" : "#F5EFE4", text: "#A88444" },
    { bg: "#6D4AFF", text: "#FFFFFF" },
    { bg: isBlack ? "#FAFAFA" : "#18181B", text: isBlack ? "#0A0A0A" : "#FFFFFF" },
  ];

  return (
    <section id="projects" aria-label="Selected Work">
      <div style={{ marginBottom: 18 }}>
        <h2 style={{ color: t.text, fontSize: "1.4rem", margin: 0, fontWeight: 800 }}>Selected Work</h2>
        <p style={{ color: t.muted, fontSize: "0.86rem", margin: "4px 0 0" }}>
          Layered project deck — hover to fan open, click any card to view details.
        </p>
      </div>

      {/* Stacked / Fanning Pallet Deck */}
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: "grid",
          gap: hovered ? 16 : 0,
          transition: "gap 320ms cubic-bezier(0.22, 1, 0.36, 1)",
          paddingBottom: 12,
        }}
      >
        {projects.map((p, idx) => {
          const badge = badgeColors[idx % badgeColors.length];
          const isOpen = openedProject?.id === p.id || openedProject?.title === p.title;
          const overlapOffset = idx === 0 ? 0 : hovered ? 0 : -46;
          const scale = hovered ? 1 : 1 - (projects.length - 1 - idx) * 0.015;

          return (
            <article
              key={p.id || idx}
              onClick={() => setOpenedProject(isOpen ? null : p)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setOpenedProject(isOpen ? null : p);
                }
              }}
              style={{
                cursor: "pointer",
                position: "relative",
                zIndex: isOpen ? 20 : idx + 1,
                marginTop: overlapOffset,
                transform: `scale(${isOpen ? 1.01 : scale})`,
                background: t.bg,
                border: `1.5px solid ${isOpen ? "#6D4AFF" : t.border}`,
                borderRadius: 20,
                padding: "1.4rem 1.6rem",
                boxShadow: hovered
                  ? "0 14px 32px rgba(15, 14, 23, 0.09)"
                  : "0 -4px 18px rgba(15, 14, 23, 0.07), 0 10px 24px rgba(15, 14, 23, 0.08)",
                transition: "margin-top 320ms cubic-bezier(0.22, 1, 0.36, 1), transform 320ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms ease, box-shadow 260ms ease",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                <div style={{ flex: "1 1 320px" }}>
                  <h3 style={{ color: t.text, fontSize: "1.15rem", margin: "0 0 0.35rem", fontWeight: 700 }}>{p.title}</h3>
                  <p style={{ color: t.muted, fontSize: "0.88rem", margin: "0 0 0.85rem", lineHeight: 1.5 }}>{p.summary}</p>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                    <span style={{ padding: "4px 11px", borderRadius: 999, background: badge.bg, color: badge.text, fontSize: "0.74rem", fontWeight: 700 }}>
                      {p.category} · {p.year}
                    </span>
                    <span style={{ fontSize: "0.78rem", color: t.muted, fontWeight: 600 }}>{p.metric}</span>
                  </div>
                </div>

                <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#6D4AFF" }}>
                  {isOpen ? "Close ↑" : "Open →"}
                </span>
              </div>

              {isOpen && (
                <div style={{ marginTop: 16, paddingTop: 14, borderTop: `1px solid ${t.border}`, display: "grid", gap: 10 }}>
                  {p.image_url && (
                    <img
                      src={p.image_url}
                      alt={p.title}
                      style={{ width: "100%", maxHeight: 260, objectFit: "cover", borderRadius: 12, border: `1px solid ${t.border}` }}
                    />
                  )}
                  <div style={{ fontSize: "0.88rem", color: t.text, lineHeight: 1.6 }}>
                    <strong>Outcome &amp; Scope:</strong> {p.summary} ({p.metric}).
                  </div>
                  {p.live_url && (
                    <a href={p.live_url} target="_blank" rel="noreferrer" style={{ color: "#6D4AFF", fontWeight: 700, fontSize: "0.85rem", textDecoration: "none" }}>
                      Visit Live Project ↗
                    </a>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

/**
 * Experience — Clean chronological list.
 */
export function ExperienceTimeline({ experiences = [], theme = "white" }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  if (!experiences.length) return null;

  return (
    <section aria-label="Experience">
      <h2 style={{ color: t.text, fontSize: "1.2rem", margin: "0 0 1rem", fontWeight: 700 }}>Experience</h2>
      <div style={{ display: "grid", gap: 12 }}>
        {experiences.map((exp, idx) => (
          <article
            key={exp.id || idx}
            style={{
              paddingBottom: 12,
              borderBottom: idx < experiences.length - 1 ? `1px solid ${t.border}` : "none",
            }}
          >
            <div style={{ fontWeight: 700, fontSize: "0.96rem", color: t.text }}>{exp.role}</div>
            <div style={{ fontSize: "0.82rem", color: t.muted, marginTop: 2 }}>
              {exp.organisation} · {exp.period}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/**
 * Latest Updates — Clean date-led list.
 */
export function PostFeed({ posts = [], theme = "white" }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  return (
    <section aria-label="Latest Updates">
      <h2 style={{ color: t.text, fontSize: "1.2rem", margin: "0 0 1rem", fontWeight: 700 }}>Latest Updates</h2>
      <div style={{ display: "grid", gap: 12 }}>
        {posts.map((post, idx) => (
          <article
            key={post.id || idx}
            style={{
              paddingBottom: 12,
              borderBottom: idx < posts.length - 1 ? `1px solid ${t.border}` : "none",
            }}
          >
            <div style={{ fontSize: "0.78rem", color: t.muted, marginBottom: 2 }}>{post.publishedAt}</div>
            <div style={{ fontWeight: 700, fontSize: "0.94rem", color: t.text }}>{post.title}</div>
          </article>
        ))}
      </div>
    </section>
  );
}

/**
 * Retained exports for compatibility with @vira/ui consumers.
 */
export function CapabilitiesGrid() {
  return null;
}

export function EducationCredibilityGrid() {
  return null;
}

export function ServicesGrid() {
  return null;
}
