"use client";

import { useState } from "react";
import { VIRA_THEMES } from "@vira/core";
import { ViraButton } from "./Buttons";

/**
 * Hero Section — Exact Enigma Video Flow:
 * Left vertical icon rail + Sculpted off-white/buttercream hero + 01 | 02 | 03 interactive card.
 * No purple anywhere; uses Pure White, Warm Light Gray, Buttercream (#FAF9D7), Obsidian (#111111).
 */
export function EditorialBanner({
  kicker = "ENGINEER · EDUCATOR · BUILDER",
  headline = "Samuel Adjetey Mensah — Engineer, Educator & Builder",
  abbreviation = "I build dependable software, mentor engineers, and craft tools that help people share real work.",
  bannerUrl = "",
  onHireClick,
  resumeUrl = "",
  theme = "white",
}) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  const isBlack = t.mode === "black";
  const [activeSlide, setActiveSlide] = useState("02");

  const slideNotes = {
    "01": { label: "Systems Architecture", metric: "99.99%" },
    "02": { label: "Engineers Mentored", metric: "420+" },
    "03": { label: "Verified Releases", metric: "100%" },
  };

  if (bannerUrl) {
    return (
      <section className="vira-scroll-stage" style={{ width: "100%", position: "relative", overflow: "hidden", borderBottom: `1px solid ${t.border}` }}>
        <img
          src={bannerUrl}
          alt={headline}
          style={{ width: "100%", height: "clamp(260px, 40vw, 440px)", objectFit: "cover", display: "block" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(17,17,17,0.12) 0%, rgba(17,17,17,0.75) 100%)",
            display: "flex",
            alignItems: "flex-end",
            padding: "clamp(1.5rem, 4vw, 3rem) 24px",
          }}
        >
          <div style={{ maxWidth: 1120, width: "100%", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20, flexWrap: "wrap" }}>
            <div>
              <p style={{ color: "#C5A46D", fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.1em", margin: "0 0 0.4rem" }}>{kicker}</p>
              <h1 style={{ margin: "0 0 0.5rem", fontSize: "clamp(1.9rem, 4vw, 2.9rem)", fontWeight: 800, color: "#FFFFFF" }}>{headline}</h1>
              <p style={{ margin: 0, color: "rgba(255,255,255,0.85)", maxWidth: 560, fontSize: "0.98rem" }}>{abbreviation}</p>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <ViraButton variant="btn-magnetic-primary" theme={theme} onClick={onHireClick} href={onHireClick ? undefined : "#contact"}>
                Hire Me →
              </ViraButton>
              <ViraButton variant="btn-editorial-outline" theme="black" href={resumeUrl || "#projects"}>
                Selected Work
              </ViraButton>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className="vira-scroll-stage"
      style={{
        width: "100%",
        padding: "1.25rem 24px 0",
        boxSizing: "border-box",
      }}
    >
      <div style={{ display: "flex", gap: 18, alignItems: "stretch", maxWidth: 1280, margin: "0 auto" }}>
        {/* Left Vertical Icon Rail (exact Enigma video left rail) */}
        <aside
          className="vira-desktop-only"
          style={{
            width: 52,
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "12px 0",
          }}
        >
          <div style={{ display: "grid", gap: 14 }}>
            {[
              { icon: "⚓", href: "#top", label: "Hero" },
              { icon: "◎", href: "#projects", label: "Pallets" },
              { icon: "▤", href: "#selected-work", label: "Selected Work" },
              { icon: "◷", href: "#experience", label: "Experience" },
              { icon: "◔", href: "#updates", label: "Updates" },
            ].map((item, idx) => (
              <a
                key={item.label}
                href={item.href}
                title={item.label}
                className="vira-hover-item"
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: "50%",
                  display: "grid",
                  placeItems: "center",
                  background: idx === 0 ? (isBlack ? "#2A281A" : "#FAF9D7") : t.bg,
                  border: `1px solid ${t.border}`,
                  color: t.text,
                  fontSize: "0.82rem",
                  textDecoration: "none",
                }}
              >
                {item.icon}
              </a>
            ))}
          </div>

          <a
            href="#projects"
            aria-label="Scroll down"
            className="vira-hover-item"
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: isBlack ? "#FFFFFF" : "#111111",
              color: isBlack ? "#111111" : "#FFFFFF",
              display: "grid",
              placeItems: "center",
              textDecoration: "none",
              fontSize: "0.9rem",
              fontWeight: 700,
            }}
          >
            ↓
          </a>
        </aside>

        {/* Main Sculpted Enigma Hero Card */}
        <div
          style={{
            flex: 1,
            background: isBlack
              ? "radial-gradient(circle at 50% 42%, #202020 0%, #141414 70%)"
              : "radial-gradient(circle at 50% 42%, #F2F2F2 0%, #FAFAFA 62%, #FFFFFF 100%)",
            border: `1px solid ${t.border}`,
            borderRadius: 28,
            padding: "clamp(2rem, 4.5vw, 3.5rem)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "2.5rem",
            minHeight: 420,
            boxSizing: "border-box",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 20, flexWrap: "wrap" }}>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={onHireClick}
                className="vira-hover-item"
                style={{
                  padding: "9px 18px",
                  borderRadius: 999,
                  border: "none",
                  background: isBlack ? "#2C2A1E" : "#FAF9D7",
                  color: t.text,
                  fontWeight: 600,
                  fontSize: "0.84rem",
                  cursor: "pointer",
                }}
              >
                Hire Me
              </button>
              <ViraButton variant="btn-editorial-outline" theme={theme} href={resumeUrl || "#projects"}>
                {resumeUrl ? "Download Résumé" : "Explore Work"}
              </ViraButton>
            </div>

            <div style={{ fontSize: "0.78rem", color: t.muted, maxWidth: 220, textAlign: "right", lineHeight: 1.45 }}>
              {kicker}
            </div>
          </div>

          <h1 style={{ margin: 0, fontSize: "clamp(2.1rem, 4.8vw, 3.5rem)", lineHeight: 1.06, fontWeight: 700, letterSpacing: "-0.03em", color: t.text, maxWidth: 740 }}>
            {headline}
          </h1>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20, flexWrap: "wrap" }}>
            <p style={{ color: t.muted, fontSize: "0.96rem", maxWidth: 420, margin: 0, lineHeight: 1.55 }}>
              {abbreviation}
            </p>

            {/* Interactive 01 | 02 | 03 Buttercream KPI Card (exact Enigma video) */}
            <div
              style={{
                background: isBlack ? "#201F18" : "#FAF9D7",
                border: `1px solid ${isBlack ? "#343224" : "#ECE8BE"}`,
                borderRadius: 22,
                padding: "1.1rem 1.35rem",
                minWidth: 230,
                display: "grid",
                gap: 10,
              }}
            >
              <div style={{ fontSize: "0.76rem", color: t.muted, fontWeight: 600 }}>
                {slideNotes[activeSlide].label}
              </div>
              <div style={{ fontSize: "2rem", fontWeight: 800, color: t.text, lineHeight: 1 }}>
                {slideNotes[activeSlide].metric}
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {["01", "02", "03"].map((num) => {
                  const act = activeSlide === num;
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setActiveSlide(num)}
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: "50%",
                        border: `1px solid ${act ? "transparent" : t.border}`,
                        background: act ? (isBlack ? "#FFFFFF" : "#111111") : "transparent",
                        color: act ? (isBlack ? "#111111" : "#FFFFFF") : t.text,
                        fontSize: "0.76rem",
                        fontWeight: 700,
                        cursor: "pointer",
                        transition: "all 200ms ease",
                      }}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Vertically Stacked Overlapping Pallet Cards (Enigma Flow) + SELECTED WORK Staggered Filmstrip.
 * Zero purple — pure Enigma White, Buttercream (#FAF9D7), Mist (#F7F7F9), Obsidian (#111111).
 */
export function ProjectCarousel({ projects = [], theme = "white" }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  const isBlack = t.mode === "black";
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [openedProject, setOpenedProject] = useState(null);
  const [showAllWorks, setShowAllWorks] = useState(false);

  const palletThemes = isBlack
    ? [
        { bg: "#1E1D15", border: "#333122", pillBg: "#2B291C", pillText: "#F2EBC2" },
        { bg: "#171717", border: "#2B2B2B", pillBg: "#252525", pillText: "#E5E5E5" },
        { bg: "#1E1D15", border: "#333122", pillBg: "#2B291C", pillText: "#F2EBC2" },
      ]
    : [
        { bg: "#FAF9D7", border: "#ECE8BE", pillBg: "#FFFFFF", pillText: "#111111" },
        { bg: "#F7F7F9", border: "#E6E6EA", pillBg: "#FFFFFF", pillText: "#111111" },
        { bg: "#FAF9D7", border: "#ECE8BE", pillBg: "#FFFFFF", pillText: "#111111" },
      ];

  const filmHeights = [130, 175, 115, 220];

  return (
    <div style={{ display: "grid", gap: "4rem" }}>
      {/* Stacked Overlapping Vertical Pallet Cards */}
      <section id="projects" className="vira-scroll-stage" aria-label="Selected Pallets" style={{ maxWidth: 1080, width: "100%", margin: "0 auto", padding: "0 24px", boxSizing: "border-box" }}>
        <div style={{ display: "grid", gap: 0 }}>
          {projects.map((p, idx) => {
            const pal = palletThemes[idx % palletThemes.length];
            const isHovered = hoveredIdx === idx;
            const marginTop = idx === 0 ? 0 : hoveredIdx !== null ? 16 : -26;

            return (
              <article
                key={p.id || idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => setOpenedProject(p)}
                style={{
                  position: "relative",
                  zIndex: isHovered ? 20 : idx + 1,
                  marginTop,
                  transform: isHovered ? "translateY(-6px) scale(1.01)" : "translateY(0) scale(1)",
                  background: pal.bg,
                  border: `1.5px solid ${isHovered ? t.text : pal.border}`,
                  borderRadius: 28,
                  padding: "clamp(1.5rem, 3.2vw, 2.4rem)",
                  boxShadow: isHovered
                    ? "0 24px 48px rgba(0, 0, 0, 0.12)"
                    : "0 -4px 16px rgba(0, 0, 0, 0.04), 0 10px 24px rgba(0, 0, 0, 0.06)",
                  cursor: "pointer",
                  transition: "margin-top 320ms cubic-bezier(0.22, 1, 0.36, 1), transform 280ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms ease, box-shadow 260ms ease",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 24,
                  flexWrap: "wrap",
                }}
              >
                <div style={{ flex: "1 1 340px" }}>
                  <span
                    style={{
                      display: "inline-block",
                      padding: "5px 13px",
                      borderRadius: 999,
                      border: `1px solid ${t.border}`,
                      background: pal.pillBg,
                      color: pal.pillText,
                      fontSize: "0.72rem",
                      fontWeight: 600,
                      marginBottom: 16,
                    }}
                  >
                    {p.category} · {p.year}
                  </span>
                  <h3 style={{ margin: "0 0 8px", fontSize: "clamp(1.25rem, 2.6vw, 1.65rem)", fontWeight: 700, color: t.text }}>
                    {p.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: "0.92rem", color: t.muted, lineHeight: 1.55, maxWidth: 480 }}>
                    {p.summary}
                  </p>
                </div>

                {/* Right Visual Frame + Floating Metric Badge */}
                <div
                  style={{
                    flex: "0 1 290px",
                    minWidth: 220,
                    height: 144,
                    borderRadius: 18,
                    background: p.image_url ? `url(${p.image_url}) center/cover` : t.bg,
                    border: `1px solid ${t.border}`,
                    position: "relative",
                    padding: 14,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div style={{ display: "flex", gap: 5 }}>
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#D4D4D4" }} />
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#D4D4D4" }} />
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#D4D4D4" }} />
                  </div>
                  <div
                    style={{
                      alignSelf: "flex-start",
                      background: isBlack ? "#FFFFFF" : "#111111",
                      color: isBlack ? "#111111" : "#FFFFFF",
                      borderRadius: 14,
                      padding: "8px 14px",
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      boxShadow: "0 8px 20px rgba(0,0,0,0.16)",
                    }}
                  >
                    {p.metric}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SELECTED WORK Watermark + Titles ABOVE Thumbnails + All Works Zoom-Out Horizontal Strip */}
      <section id="selected-work" className="vira-scroll-stage" aria-label="Selected Work Gallery" style={{ maxWidth: 1180, width: "100%", margin: "0 auto", padding: "0 24px", boxSizing: "border-box", position: "relative" }}>
        <div
          aria-hidden="true"
          style={{
            fontSize: "clamp(3rem, 10vw, 7.2rem)",
            fontWeight: 800,
            letterSpacing: "0.02em",
            color: isBlack ? "rgba(255,255,255,0.05)" : "rgba(17,17,17,0.055)",
            textAlign: "center",
            lineHeight: 0.9,
            userSelect: "none",
            marginBottom: 12,
          }}
        >
          SELECTED WORK
        </div>

        <div
          style={{
            display: "flex",
            gap: showAllWorks ? 10 : 18,
            alignItems: showAllWorks ? "center" : "flex-end",
            overflowX: "auto",
            padding: "12px 4px 20px",
            transition: "all 360ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {projects.map((p, idx) => (
            <article
              key={`film-${p.id || idx}`}
              onClick={() => setOpenedProject(p)}
              className="vira-hover-item"
              style={{
                flex: showAllWorks ? "1 1 130px" : "1 1 220px",
                minWidth: showAllWorks ? 120 : 200,
                cursor: "pointer",
                transition: "all 340ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {/* Title ABOVE Thumbnail (exact Enigma late_03.jpg layout) */}
              {!showAllWorks && (
                <div style={{ fontSize: "0.78rem", color: t.muted, fontWeight: 600, marginBottom: 8 }}>
                  {p.title}
                </div>
              )}
              <div
                style={{
                  height: showAllWorks ? 96 : filmHeights[idx % filmHeights.length],
                  borderRadius: 16,
                  background: p.image_url ? `url(${p.image_url}) center/cover` : palletThemes[idx % palletThemes.length].bg,
                  border: `1px solid ${t.border}`,
                  boxShadow: "0 10px 24px rgba(0, 0, 0, 0.06)",
                  transition: "height 340ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
            </article>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
          <span style={{ fontSize: "0.76rem", color: t.muted }}>Scroll to explore</span>
          <button
            type="button"
            onClick={() => setShowAllWorks((prev) => !prev)}
            className="vira-knob-btn"
            style={{
              padding: "10px 22px",
              borderRadius: 999,
              border: "none",
              background: isBlack ? "#FFFFFF" : "#111111",
              color: isBlack ? "#111111" : "#FFFFFF",
              fontSize: "0.84rem",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {showAllWorks ? "Close Strip" : "All Works"}
          </button>
          <span style={{ width: 80 }} />
        </div>
      </section>

      {/* Full Case Study Modal */}
      {openedProject && (
        <div
          onClick={() => setOpenedProject(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(10, 10, 10, 0.62)",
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
              <span style={{ fontSize: "0.76rem", fontWeight: 700, color: t.muted }}>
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
    </div>
  );
}

/**
 * Experience — Clean two-column list.
 */
export function ExperienceTimeline({ experiences = [], theme = "white" }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  if (!experiences.length) return null;

  return (
    <section id="experience" className="vira-scroll-stage" aria-label="Experience" style={{ maxWidth: 1080, width: "100%", margin: "0 auto", padding: "0 24px", boxSizing: "border-box" }}>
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
 * Latest Updates — Clean 3-card updates band.
 */
export function PostFeed({ posts = [], theme = "white" }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  return (
    <section id="updates" className="vira-scroll-stage" aria-label="Latest updates" style={{ width: "100%", background: t.surface, borderTop: `1px solid ${t.border}`, padding: "2.5rem 24px", boxSizing: "border-box" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <h2 style={{ color: t.text, fontSize: "1.35rem", margin: "0 0 1.25rem", fontWeight: 800 }}>Latest updates</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 16 }}>
          {posts.map((post, idx) => (
            <article
              key={post.id || idx}
              className="vira-hover-item"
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
