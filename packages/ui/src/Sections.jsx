"use client";

import { useState } from "react";
import { VIRA_THEMES } from "@vira/core";
import { ViraButton } from "./Buttons";

/**
 * Hero Banner — Full-width clean banner (supports custom uploaded banner image).
 * Matches Subframe's VIRA Portfolio Stacked Pallets layout.
 */
export function EditorialBanner({
  kicker = "ENGINEER · EDUCATOR · BUILDER",
  headline = "Samuel Adjetey Mensah",
  abbreviation = "I build dependable software, mentor engineers, and craft tools that help people share real work.",
  bannerUrl = "",
  onHireClick,
  resumeUrl = "",
  theme = "white",
}) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;

  return (
    <section
      style={{
        width: "100%",
        background: t.surface,
        borderBottom: `1px solid ${t.border}`,
        overflow: "hidden",
      }}
    >
      {bannerUrl ? (
        <div style={{ position: "relative", width: "100%", maxHeight: 420, overflow: "hidden" }}>
          <img
            src={bannerUrl}
            alt={headline}
            style={{ width: "100%", height: "clamp(240px, 38vw, 420px)", objectFit: "cover", display: "block" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(180deg, rgba(10,10,13,0.15) 0%, rgba(10,10,13,0.72) 100%)",
              display: "flex",
              alignItems: "flex-end",
              padding: "clamp(1.5rem, 4vw, 3rem) 24px",
            }}
          >
            <div style={{ maxWidth: 1080, width: "100%", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20, flexWrap: "wrap" }}>
              <div>
                <p style={{ color: "#C5A46D", fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.1em", margin: "0 0 0.4rem" }}>{kicker}</p>
                <h1 style={{ margin: "0 0 0.5rem", fontSize: "clamp(1.9rem, 4vw, 2.8rem)", fontWeight: 800, color: "#FFFFFF" }}>{headline}</h1>
                <p style={{ margin: 0, color: "rgba(255,255,255,0.85)", maxWidth: 560, fontSize: "0.98rem" }}>{abbreviation}</p>
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <ViraButton variant="btn-magnetic-primary" theme={theme} onClick={onHireClick} href={onHireClick ? undefined : "#contact"}>
                  Hire Me
                </ViraButton>
                <ViraButton variant="btn-editorial-outline" theme="black" href={resumeUrl || "#projects"}>
                  {resumeUrl ? "Download Résumé" : "Selected Work"}
                </ViraButton>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div
          style={{
            maxWidth: 1080,
            margin: "0 auto",
            padding: "clamp(2rem, 5vw, 3.5rem) 24px",
            display: "flex",
            alignItems: "center",
            gap: "2rem",
            flexWrap: "wrap",
          }}
        >
          <div style={{ flex: "1 1 420px" }}>
            <h1 style={{ margin: "0 0 0.4rem", fontSize: "clamp(2rem, 4.2vw, 2.85rem)", fontWeight: 800, letterSpacing: "-0.025em", color: t.text }}>
              {headline}
            </h1>
            <p style={{ color: "#6D4AFF", fontSize: "0.95rem", fontWeight: 600, margin: "0 0 0.9rem" }}>
              {kicker}
            </p>
            <p style={{ color: t.muted, fontSize: "1rem", maxWidth: 560, margin: "0 0 1.5rem", lineHeight: 1.6 }}>
              {abbreviation}
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <ViraButton variant="btn-magnetic-primary" theme={theme} onClick={onHireClick} href={onHireClick ? undefined : "#contact"}>
                Hire Me
              </ViraButton>
              <ViraButton variant="btn-editorial-outline" theme={theme} href={resumeUrl || "#projects"}>
                {resumeUrl ? "Download Résumé" : "Download Résumé"}
              </ViraButton>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/**
 * Selected Work — True Stacked Card Deck ("Pallets, one on top of the other").
 * Default: cards stacked directly on top of each other inside the tray.
 * Hover: fans/spreads out horizontally so every card is visible.
 * Click: opens the full case study modal.
 */
export function ProjectCarousel({ projects = [], theme = "white" }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  const isBlack = t.mode === "black";
  const [spread, setSpread] = useState(false);
  const [openedProject, setOpenedProject] = useState(null);

  const cardTints = isBlack
    ? ["#1B1730", "#261B29", "#172233"]
    : ["#EDE9FE", "#FCE7F3", "#E0F2FE"];

  return (
    <section id="projects" aria-label="Selected work" style={{ maxWidth: 1080, width: "100%", margin: "0 auto", padding: "0 24px", boxSizing: "border-box" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 16, gap: 12, flexWrap: "wrap" }}>
        <div>
          <h2 style={{ color: t.text, fontSize: "1.45rem", margin: 0, fontWeight: 800 }}>Selected work</h2>
          <p style={{ color: t.muted, fontSize: "0.86rem", margin: "4px 0 0" }}>
            Hover the stack to spread it out. Click a card to read the full case study.
          </p>
        </div>
        <span style={{ fontSize: "0.82rem", color: t.muted, fontWeight: 600 }}>
          {projects.length} projects
        </span>
      </div>

      {/* Subframe Soft Lavender Tray */}
      <div
        onMouseEnter={() => setSpread(true)}
        onMouseLeave={() => setSpread(false)}
        style={{
          background: t.surface,
          border: `1px solid ${t.border}`,
          borderRadius: 24,
          padding: spread ? "2.25rem 1.5rem" : "3.25rem 1.5rem",
          minHeight: 330,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: spread ? "wrap" : "nowrap",
          gap: spread ? 18 : 0,
          position: "relative",
          transition: "padding 320ms ease",
          overflow: "hidden",
        }}
      >
        {!spread ? (
          /* Stacked Deck (one directly on top of the other) */
          <div style={{ position: "relative", width: "min(300px, 100%)", height: 270 }}>
            {projects.map((p, idx) => {
              const depth = projects.length - 1 - idx;
              const isFront = idx === 0;
              const translateY = -idx * 8;
              const rotate = idx === 0 ? 0 : idx % 2 === 1 ? -3 : 3;
              const scale = 1 - idx * 0.03;

              return (
                <article
                  key={p.id || idx}
                  onClick={() => setOpenedProject(p)}
                  style={{
                    position: "absolute",
                    inset: 0,
                    zIndex: depth + 1,
                    transform: `translateY(${translateY}px) rotate(${rotate}deg) scale(${scale})`,
                    background: t.bg,
                    border: `1px solid ${t.border}`,
                    borderRadius: 18,
                    overflow: "hidden",
                    cursor: "pointer",
                    boxShadow: isFront
                      ? "0 18px 40px rgba(15, 14, 23, 0.14)"
                      : "0 8px 20px rgba(15, 14, 23, 0.08)",
                    transition: "transform 340ms cubic-bezier(0.22, 1, 0.36, 1)",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div
                    style={{
                      height: 126,
                      background: p.image_url ? `url(${p.image_url}) center/cover` : cardTints[idx % cardTints.length],
                      borderBottom: `1px solid ${t.border}`,
                      display: "flex",
                      alignItems: "flex-end",
                      padding: 12,
                    }}
                  >
                    {!p.image_url && (
                      <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "#6D4AFF", background: t.bg, padding: "3px 9px", borderRadius: 999 }}>
                        {p.category} · {p.year}
                      </span>
                    )}
                  </div>
                  <div style={{ padding: "14px 16px" }}>
                    <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#6D4AFF", marginBottom: 4 }}>
                      {p.category} · {p.year}
                    </div>
                    <h3 style={{ margin: "0 0 6px", fontSize: "1.02rem", fontWeight: 700, color: t.text }}>{p.title}</h3>
                    <p style={{ margin: 0, fontSize: "0.8rem", color: t.muted, lineHeight: 1.45, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                      {p.summary}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Spread / Opened Row on Hover */
          projects.map((p, idx) => (
            <article
              key={p.id || idx}
              onClick={() => setOpenedProject(p)}
              className="vira-hover-item"
              style={{
                width: 265,
                background: t.bg,
                border: `1.5px solid ${t.border}`,
                borderRadius: 18,
                overflow: "hidden",
                cursor: "pointer",
                boxShadow: "0 12px 28px rgba(15, 14, 23, 0.1)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  height: 118,
                  background: p.image_url ? `url(${p.image_url}) center/cover` : cardTints[idx % cardTints.length],
                  borderBottom: `1px solid ${t.border}`,
                  display: "flex",
                  alignItems: "flex-end",
                  padding: 10,
                }}
              >
                {!p.image_url && (
                  <span style={{ fontSize: "0.68rem", fontWeight: 700, color: "#6D4AFF", background: t.bg, padding: "2px 8px", borderRadius: 999 }}>
                    {p.category} · {p.year}
                  </span>
                )}
              </div>
              <div style={{ padding: "14px 16px" }}>
                <div style={{ fontSize: "0.7rem", fontWeight: 700, color: "#6D4AFF", marginBottom: 4 }}>
                  {p.category} · {p.year}
                </div>
                <h3 style={{ margin: "0 0 6px", fontSize: "1rem", fontWeight: 700, color: t.text }}>{p.title}</h3>
                <p style={{ margin: "0 0 10px", fontSize: "0.8rem", color: t.muted, lineHeight: 1.45 }}>{p.summary}</p>
                <div style={{ fontSize: "0.76rem", fontWeight: 700, color: "#6D4AFF" }}>Open case study →</div>
              </div>
            </article>
          ))
        )}
      </div>

      {/* Full Case Study Modal when a card is clicked */}
      {openedProject && (
        <div
          onClick={() => setOpenedProject(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(10, 10, 15, 0.62)",
            backdropFilter: "blur(6px)",
            zIndex: 60,
            display: "grid",
            placeItems: "center",
            padding: 20,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(620px, 100%)",
              background: t.bg,
              border: `1px solid ${t.border}`,
              borderRadius: 24,
              padding: "1.75rem",
              boxShadow: "0 24px 60px rgba(0,0,0,0.28)",
              display: "grid",
              gap: 14,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "0.76rem", fontWeight: 700, color: "#6D4AFF" }}>
                {openedProject.category} · {openedProject.year}
              </span>
              <button
                type="button"
                onClick={() => setOpenedProject(null)}
                style={{ background: "none", border: "none", fontSize: "1.1rem", color: t.muted, cursor: "pointer" }}
              >
                ✕
              </button>
            </div>
            <h3 style={{ margin: 0, fontSize: "1.45rem", color: t.text }}>{openedProject.title}</h3>
            {openedProject.image_url && (
              <img
                src={openedProject.image_url}
                alt={openedProject.title}
                style={{ width: "100%", maxHeight: 280, objectFit: "cover", borderRadius: 14, border: `1px solid ${t.border}` }}
              />
            )}
            <p style={{ margin: 0, fontSize: "0.95rem", color: t.muted, lineHeight: 1.6 }}>{openedProject.summary}</p>
            <div style={{ padding: "10px 14px", borderRadius: 12, background: t.surface, fontSize: "0.86rem", fontWeight: 600, color: t.text }}>
              Outcome: {openedProject.metric}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/**
 * Experience — Subframe clean two-column table list.
 */
export function ExperienceTimeline({ experiences = [], theme = "white" }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  if (!experiences.length) return null;

  return (
    <section aria-label="Experience" style={{ maxWidth: 1080, width: "100%", margin: "0 auto", padding: "0 24px", boxSizing: "border-box" }}>
      <h2 style={{ color: t.text, fontSize: "1.35rem", margin: "0 0 1rem", fontWeight: 800 }}>Experience</h2>
      <div style={{ borderTop: `1px solid ${t.border}` }}>
        {experiences.map((exp, idx) => (
          <article
            key={exp.id || idx}
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(130px, 180px) 1fr",
              gap: 16,
              padding: "1.1rem 0",
              borderBottom: `1px solid ${t.border}`,
              alignItems: "baseline",
            }}
          >
            <span style={{ fontSize: "0.82rem", color: t.muted }}>{exp.period}</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: "0.98rem", color: t.text }}>
                {exp.role}, {exp.organisation}
              </div>
              <p style={{ margin: "4px 0 0", fontSize: "0.86rem", color: t.muted, lineHeight: 1.5 }}>{exp.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/**
 * Latest Updates — Subframe soft lavender band with 3 white cards.
 */
export function PostFeed({ posts = [], theme = "white" }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  return (
    <section aria-label="Latest updates" style={{ width: "100%", background: t.surface, borderTop: `1px solid ${t.border}`, padding: "2.5rem 24px", boxSizing: "border-box" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <h2 style={{ color: t.text, fontSize: "1.35rem", margin: "0 0 1.25rem", fontWeight: 800 }}>Latest updates</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 16 }}>
          {posts.map((post, idx) => (
            <article
              key={post.id || idx}
              style={{
                background: t.bg,
                border: `1px solid ${t.border}`,
                borderRadius: 16,
                padding: "1.2rem",
              }}
            >
              <div style={{ fontSize: "0.76rem", color: t.muted, marginBottom: 6 }}>{post.publishedAt}</div>
              <h3 style={{ margin: "0 0 6px", fontSize: "0.98rem", fontWeight: 700, color: t.text }}>{post.title}</h3>
              <p style={{ margin: 0, fontSize: "0.84rem", color: t.muted, lineHeight: 1.5 }}>{post.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CapabilitiesGrid() {
  return null;
}

export function EducationCredibilityGrid() {
  return null;
}

export function ServicesGrid() {
  return null;
}
