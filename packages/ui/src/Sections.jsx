"use client";

import { useState } from "react";
import { VIRA_THEMES } from "@vira/core";
import { ViraButton } from "./Buttons";
import { ViraAnimatedLogo } from "./ViraAnimatedLogo";
import { ViraWordmark } from "./ViraWordmark";

/**
 * Editorial Banner (Mobile-First -> Tablet -> Desktop) — Subframe & Nano Banana Monochrome Layout.
 * Champagne Gold (#C5A46D) is reserved strictly for the VIRA logo & its description.
 */
export function EditorialBanner({
  kicker = "SAMUEL ADJETEY MENSAH · ENGINEER · EDUCATOR · INNOVATOR",
  headline = "VIRA",
  abbreviation = "Verified Identity of Résumé and Achievement — One cryptographically anchored record for everything you have built, studied, and shipped.",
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
        padding: "clamp(1.5rem, 4vw, 2.75rem)",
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
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 28, flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 380px" }}>
          <p style={{ color: t.muted, fontSize: "0.74rem", fontWeight: 700, letterSpacing: "0.14em", margin: "0 0 0.65rem" }}>
            {kicker}
          </p>
          <h1 style={{ margin: "0 0 0.85rem" }} aria-label={headline}>
            <ViraWordmark height={44} theme={theme} />
          </h1>
          <p style={{ color: isBlack ? "#D6C5A3" : "#4B473F", fontSize: "0.98rem", maxWidth: 600, margin: "0 0 1.5rem", lineHeight: 1.65 }}>
            {abbreviation}
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <ViraButton variant="btn-magnetic-primary" theme={theme} href="#contact">
              Commission / Hire Me →
            </ViraButton>
            <ViraButton variant="btn-editorial-outline" theme={theme} href="#resume">
              Download Résumé
            </ViraButton>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 20 }}>
          <ViraAnimatedLogo size={88} theme={theme} />
          <div style={{ display: "flex", gap: 24, paddingTop: 12, borderTop: `1px solid ${t.border}` }}>
            <div>
              <div style={{ fontSize: "1.25rem", fontWeight: 800, color: t.text }}>48</div>
              <div style={{ fontSize: "0.72rem", color: t.muted }}>Verified entries</div>
            </div>
            <div>
              <div style={{ fontSize: "1.25rem", fontWeight: 800, color: t.text }}>12</div>
              <div style={{ fontSize: "0.72rem", color: t.muted }}>Issuers linked</div>
            </div>
            <div>
              <div style={{ fontSize: "1.25rem", fontWeight: 800, color: t.text }}>2019</div>
              <div style={{ fontSize: "0.72rem", color: t.muted }}>Record started</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Featured Projects Bento Carousel — Monochrome cards with Obsidian contrast focal card.
 */
export function ProjectCarousel({ projects = [], theme = "white" }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  const isBlack = t.mode === "black";
  const [activeIdx, setActiveIdx] = useState(1);

  return (
    <section aria-label="Featured Projects Carousel">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div>
          <h2 style={{ color: t.text, fontSize: "1.3rem", margin: 0, fontWeight: 700 }}>Featured Projects</h2>
          <p style={{ color: t.muted, fontSize: "0.82rem", margin: "4px 0 0" }}>Selected work, each confirmed by a client, employer or institution.</p>
        </div>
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
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 16,
        }}
      >
        {projects.map((p, idx) => {
          const isContrast = idx === activeIdx;
          const cardBg = isContrast ? (isBlack ? "#FAFAFA" : "#141414") : t.surface;
          const cardText = isContrast ? (isBlack ? "#0A0A0A" : "#FFFFFF") : t.text;
          const cardMuted = isContrast ? (isBlack ? "#52525B" : "#A1A1AA") : t.muted;

          return (
            <article
              key={p.id || idx}
              onClick={() => setActiveIdx(idx)}
              style={{
                cursor: "pointer",
                background: cardBg,
                border: `1px solid ${isContrast ? "transparent" : t.border}`,
                borderRadius: 20,
                padding: "1.4rem",
                minHeight: 190,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transition: "transform 220ms ease, box-shadow 220ms ease",
                boxShadow: isContrast ? "0 14px 32px rgba(0,0,0,0.16)" : "none",
              }}
            >
              <div>
                <span style={{ color: cardMuted, fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em" }}>
                  0{idx + 1} / {p.category} · {p.year}
                </span>
                <h3 style={{ color: cardText, fontSize: "1.12rem", margin: "0.5rem 0", fontWeight: 700 }}>{p.title}</h3>
                <p style={{ color: cardMuted, fontSize: "0.86rem", margin: 0, lineHeight: 1.55 }}>{p.summary}</p>
              </div>
              <div style={{ marginTop: 18, paddingTop: 12, borderTop: `1px solid ${isContrast ? "rgba(128,128,128,0.22)" : t.border}`, fontSize: "0.78rem", color: cardText, fontWeight: 600 }}>
                {p.metric}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/**
 * Live Updates & Dispatches — Subframe 2-column split with clean hairline rows.
 */
export function PostFeed({ posts = [], theme = "white" }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  return (
    <section
      aria-label="Live Post Feed"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "1.75rem",
        alignItems: "start",
        paddingTop: "0.5rem",
      }}
    >
      <div style={{ maxWidth: 340 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: "0.74rem", fontWeight: 700, color: t.pink || "#10B981", letterSpacing: "0.08em", marginBottom: 8 }}>
          <span>●</span>
          <span>LIVE FEED</span>
        </div>
        <h2 style={{ color: t.text, fontSize: "1.35rem", margin: "0 0 0.5rem", fontWeight: 700 }}>
          Live updates and dispatches
        </h2>
        <p style={{ color: t.muted, fontSize: "0.88rem", margin: 0, lineHeight: 1.6 }}>
          New verifications, endorsements and architecture notes as they arrive on the record.
        </p>
      </div>

      <div
        style={{
          gridColumn: "span 2",
          background: t.surface,
          border: `1px solid ${t.border}`,
          borderRadius: 20,
          overflow: "hidden",
        }}
      >
        {posts.map((post, idx) => (
          <article
            key={post.id || idx}
            style={{
              padding: "1.15rem 1.4rem",
              borderBottom: idx < posts.length - 1 ? `1px solid ${t.border}` : "none",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: 16,
            }}
          >
            <div>
              <div style={{ fontSize: "0.72rem", fontWeight: 700, color: t.muted, letterSpacing: "0.06em", marginBottom: 4 }}>
                {post.tag}
              </div>
              <h3 style={{ color: t.text, fontSize: "0.98rem", margin: "0 0 0.3rem", fontWeight: 700 }}>{post.title}</h3>
              <p style={{ color: t.muted, fontSize: "0.85rem", margin: 0, lineHeight: 1.5 }}>{post.excerpt}</p>
            </div>
            <span style={{ fontSize: "0.76rem", color: t.muted, whiteSpace: "nowrap", flexShrink: 0 }}>{post.publishedAt}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
