"use client";

import { useState } from "react";
import { VIRA_THEMES } from "@vira/core";
import { ViraButton } from "./Buttons";
import { ViraAnimatedLogo } from "./ViraAnimatedLogo";
import { ViraWordmark } from "./ViraWordmark";

/**
 * Editorial Banner (Mobile-First -> Tablet -> Desktop).
 * Displays VIRA, the abbreviation expansion paragraph, and primary actions.
 */
export function EditorialBanner({
  kicker = "SAMUEL ADJETEY MENSAH · ENGINEER · EDUCATOR · INNOVATOR",
  headline = "VIRA",
  abbreviation = "Verified Identity of Résumé and Achievement — Your identity. Beyond a résumé. A living professional monograph and modular platform where verified work, credentials, and craft stay under your control.",
  theme = "white",
}) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  return (
    <section
      style={{
        background: t.surface,
        border: `1px solid ${t.border}`,
        borderRadius: 24,
        padding: "clamp(1.5rem, 4vw, 3rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 140,
          height: 4,
          background: "#C5A46D",
        }}
      />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 360px" }}>
          <p style={{ color: t.pink || "#EC4899", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.14em", margin: "0 0 0.6rem" }}>
            {kicker}
          </p>
          <h1 style={{ margin: "0 0 0.9rem" }} aria-label={headline}>
            <ViraWordmark height={42} theme={theme} />
          </h1>
          <p style={{ color: t.mode === "black" ? "#D6C5A3" : "#3F3D38", fontSize: "0.98rem", maxWidth: 620, margin: "0 0 1.5rem", lineHeight: 1.65 }}>
            {abbreviation}
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <ViraButton variant="btn-magnetic-primary" theme={theme} href="#contact">
              Commission / Hire Me →
            </ViraButton>
            <ViraButton variant="btn-editorial-outline" theme={theme} href="#resume">
              Download Résumé
            </ViraButton>
          </div>
        </div>
        <div style={{ flexShrink: 0, padding: "0.5rem 1rem" }}>
          <ViraAnimatedLogo size={96} theme={theme} />
        </div>
      </div>
    </section>
  );
}

/**
 * Interactive Project Carousel (Mobile swipeable -> Tablet 2-up -> Desktop 3-up).
 */
export function ProjectCarousel({ projects = [], theme = "night" }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.night;
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section aria-label="Featured Projects Carousel">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <h2 style={{ color: t.text, fontSize: "1.2rem", margin: 0 }}>Featured Projects</h2>
        <div style={{ display: "flex", gap: 8 }}>
          <ViraButton
            variant="btn-icon-square"
            theme={theme}
            onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
          >
            ←
          </ViraButton>
          <ViraButton
            variant="btn-icon-square"
            theme={theme}
            onClick={() => setActiveIdx((i) => Math.min(Math.max(0, projects.length - 1), i + 1))}
          >
            →
          </ViraButton>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridAutoFlow: "column",
          gridAutoColumns: "minmax(270px, 1fr)",
          gap: 16,
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          paddingBottom: 8,
        }}
      >
        {projects.map((p, idx) => (
          <article
            key={p.id || idx}
            style={{
              scrollSnapAlign: "start",
              background: t.surface,
              border: `1px solid ${idx === activeIdx ? t.gold : t.border}`,
              borderRadius: 20,
              padding: "1.25rem",
              minHeight: 170,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <span style={{ color: t.gold, fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em" }}>
                {p.category} · {p.year}
              </span>
              <h3 style={{ color: t.text, fontSize: "1.08rem", margin: "0.4rem 0" }}>{p.title}</h3>
              <p style={{ color: t.muted, fontSize: "0.86rem", margin: 0, lineHeight: 1.5 }}>{p.summary}</p>
            </div>
            <div style={{ marginTop: 14, fontSize: "0.78rem", color: t.gold, fontWeight: 600 }}>
              {p.metric}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/**
 * Live Post Feed — surfaces newly published projects, dispatches, and updates.
 */
export function PostFeed({ posts = [], theme = "night" }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.night;
  return (
    <section aria-label="Live Post Feed">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <h2 style={{ color: t.text, fontSize: "1.2rem", margin: 0 }}>Latest Updates &amp; Dispatches</h2>
        <span style={{ color: t.pink || "#EC4899", fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.08em" }}>● LIVE FEED</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 14 }}>
        {posts.map((post, idx) => (
          <article
            key={post.id || idx}
            style={{
              background: t.surface,
              border: `1px solid ${t.border}`,
              borderLeft: `3px solid ${idx === 0 ? (t.pink || "#EC4899") : t.gold}`,
              borderRadius: 16,
              padding: "1.1rem 1.25rem",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.72rem", color: t.muted, marginBottom: 6 }}>
              <span style={{ color: idx === 0 ? (t.pink || "#EC4899") : t.gold, fontWeight: 700 }}>{post.tag}</span>
              <span>{post.publishedAt}</span>
            </div>
            <h3 style={{ color: t.text, fontSize: "1rem", margin: "0 0 0.4rem" }}>{post.title}</h3>
            <p style={{ color: t.muted, fontSize: "0.85rem", margin: 0, lineHeight: 1.5 }}>{post.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
