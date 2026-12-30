"use client";

import { VIRA_THEMES } from "@vira/core";
import { ViraMark } from "./ViraMark";
import { ViraButton } from "./Buttons";
import { ViraLoader } from "./Loaders";

/**
 * Formats component_key (e.g. "btn-magnetic-primary") into a clean human title.
 */
function formatComponentTitle(key = "") {
  return key
    .replace(/^(btn|nav|loader|section)-/, "")
    .split("-")
    .map((w) => (w === "3d" ? "3D" : w === "vira" ? "VIRA" : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
}

/**
 * Renders a live miniature visual preview of any registered VIRA component
 * matching Nano Banana's Enigma System Console card layout.
 */
export function CataloguePreviewCard({
  item,
  theme = "white",
  isApplied = false,
  isBusy = false,
  onApply,
  onToggleStatus,
}) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  const k = item.component_key;
  const source = item.manifest?.source || "VIRA Studio";
  const title = formatComponentTitle(k);

  function renderMiniature() {
    if (k === "nav-liquid-mercury-foil") {
      return (
        <div style={{ width: "95%", padding: "8px 12px", borderRadius: 999, border: "1px solid #C5A46D", background: t.bg, boxShadow: "0 8px 20px rgba(197,164,109,0.22)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <ViraMark size={15} theme={theme} />
          <span style={{ fontSize: 10, color: t.text, fontWeight: 700 }}>Portfolio · Studio · ERP</span>
          <span style={{ fontSize: 9, background: t.goldFoil, color: "#0A0A0A", padding: "3px 8px", borderRadius: 999, fontWeight: 800 }}>FOIL</span>
        </div>
      );
    }
    if (k === "nav-3d-glass-deck") {
      return (
        <div style={{ width: "90%", padding: "8px 12px", borderRadius: 10, background: t.bg, border: `1px solid ${t.border}`, boxShadow: "4px 5px 0 #C5A46D", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <ViraMark size={14} theme={theme} />
          <span style={{ fontSize: 10, color: t.text, fontWeight: 700 }}>3D Layered Deck</span>
        </div>
      );
    }
    if (k === "nav-orbital-arc") {
      return (
        <div style={{ width: "92%", padding: "8px 12px", borderRadius: 10, background: t.bg, border: `1px solid ${t.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ padding: 3, borderRadius: "50%", border: "1px dashed #C5A46D" }}><ViraMark size={12} theme={theme} /></span>
          <span style={{ fontSize: 10, color: "#A88444", fontWeight: 700 }}>● Portfolio · ● Studio · ● ERP</span>
        </div>
      );
    }
    if (k === "nav-notched-folder") {
      return (
        <div style={{ width: "100%", borderRadius: 10, overflow: "hidden", border: `1px solid ${t.border}` }}>
          <div style={{ background: t.goldFoil, padding: "8px 10px 0", display: "flex", gap: 6, alignItems: "flex-end" }}>
            <div style={{ padding: "5px 12px", background: t.bg, color: t.text, borderTopLeftRadius: 8, borderTopRightRadius: 8, fontSize: 11, fontWeight: 700 }}>
              Portfolio
            </div>
            <div style={{ padding: "5px 8px", color: "#0A0A0A", fontSize: 11, fontWeight: 600 }}>Studio</div>
            <div style={{ padding: "5px 8px", color: "#0A0A0A", fontSize: 11, fontWeight: 600 }}>ERP</div>
          </div>
          <div style={{ background: t.bg, padding: 10, fontSize: 10, color: t.muted }}>Notched folder tab</div>
        </div>
      );
    }
    if (k === "nav-liquid-glass") {
      return (
        <div style={{ width: "92%", padding: "8px 14px", borderRadius: 999, border: `1px solid ${t.gold}`, background: t.bg, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <ViraMark size={16} theme={theme} />
          <span style={{ fontSize: 10, color: "#A88444", fontWeight: 700 }}>● Overview · Work</span>
          <span style={{ fontSize: 10, background: t.goldFoil, color: "#0A0A0A", padding: "3px 8px", borderRadius: 999, fontWeight: 700 }}>Hire</span>
        </div>
      );
    }
    if (k === "nav-pill-in-pill") {
      return (
        <div style={{ display: "inline-flex", padding: 3, borderRadius: 999, background: t.bg, border: `1px solid ${t.border}`, gap: 4 }}>
          <span style={{ padding: "4px 10px", borderRadius: 999, background: t.goldFoil, color: "#0A0A0A", fontSize: 10, fontWeight: 700 }}>Home</span>
          <span style={{ padding: "4px 10px", fontSize: 10, color: t.muted }}>Projects</span>
          <span style={{ padding: "4px 10px", fontSize: 10, color: t.muted }}>Feed</span>
        </div>
      );
    }
    if (k === "nav-sculpted-bottom-orb") {
      return (
        <div style={{ width: "86%", height: 38, borderRadius: 20, background: t.bg, border: `1px solid ${t.border}`, display: "flex", alignItems: "center", justifyContent: "space-around", position: "relative" }}>
          <span style={{ fontSize: 10, color: "#A88444", fontWeight: 700 }}>Home</span>
          <span style={{ width: 28, height: 28, borderRadius: "50%", background: t.goldFoil, color: "#0A0A0A", display: "grid", placeItems: "center", fontWeight: 800, marginTop: -12 }}>+</span>
          <span style={{ fontSize: 10, color: t.muted }}>Menu</span>
        </div>
      );
    }
    if (item.family === "loader") {
      return <ViraLoader variant={k} theme={theme} />;
    }
    if (item.family === "button") {
      return <ViraButton variant={k} theme={theme}>Action CTA →</ViraButton>;
    }
    if (k === "section-editorial-banner") {
      return (
        <div style={{ width: "100%", padding: 12, borderRadius: 12, background: t.bg, border: `1px solid ${t.border}`, borderTop: `3px solid ${t.gold}` }}>
          <div style={{ fontSize: 9, color: "#A88444", fontWeight: 700 }}>ENGINEER · EDUCATOR</div>
          <div style={{ fontSize: 13, color: t.text, fontWeight: 700, marginTop: 2 }}>Samuel A. Mensah</div>
        </div>
      );
    }
    if (k === "section-project-carousel") {
      return (
        <div style={{ display: "flex", gap: 8, width: "100%" }}>
          <div style={{ flex: 1, padding: 10, borderRadius: 10, background: t.bg, border: `1px solid ${t.gold}`, fontSize: 10, color: t.text }}>KenteMesh</div>
          <div style={{ flex: 1, padding: 10, borderRadius: 10, background: t.bg, border: `1px solid ${t.border}`, fontSize: 10, color: t.muted }}>Guild Labs</div>
        </div>
      );
    }
    return (
      <div style={{ width: "100%", padding: 10, borderRadius: 10, background: t.bg, border: `1px solid ${t.border}`, borderLeft: `3px solid ${t.gold}` }}>
        <div style={{ fontSize: 9, color: "#A88444", fontWeight: 700 }}>LIVE DISPATCH</div>
        <div style={{ fontSize: 11, color: t.text, fontWeight: 600 }}>Newly published project update</div>
      </div>
    );
  }

  const isActive = item.status === "Active";
  const canApply = item.family === "navbar" || item.family === "loader" || item.family === "button";

  return (
    <article
      style={{
        background: t.bg,
        border: `1px solid ${t.border}`,
        borderRadius: 18,
        padding: 18,
        display: "grid",
        gap: 14,
        opacity: isActive ? 1 : 0.62,
        boxShadow: "0 4px 14px rgba(0,0,0,0.03)",
      }}
    >
      {/* 1. Clean Title & Spec Subtitle at TOP (Zero Gold Inside Cards) */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
        <div>
          <h3 style={{ margin: 0, fontSize: "1rem", fontWeight: 700, color: t.text }}>{title}</h3>
          <div style={{ fontSize: "0.76rem", color: t.muted, marginTop: 3 }}>
            {source} · {item.family}
          </div>
        </div>
        {isApplied && (
          <span
            style={{
              fontSize: "0.68rem",
              fontWeight: 700,
              padding: "2px 8px",
              borderRadius: 999,
              background: "#FAF9D7",
              color: "#111111",
              border: `1px solid ${t.border}`,
            }}
          >
            Live
          </span>
        )}
      </div>

      {/* 2. Specimen Preview Box in MIDDLE */}
      <div
        style={{
          height: 112,
          borderRadius: 12,
          background: t.surface,
          padding: 14,
          display: "grid",
          placeItems: "center",
          overflow: "hidden",
        }}
      >
        {renderMiniature()}
      </div>

      {/* 3. Compact Left-Aligned Pill Buttons at BOTTOM */}
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        {canApply && onApply ? (
          <button
            type="button"
            disabled={isBusy}
            onClick={() => onApply(item)}
            className={isApplied ? "vira-hover-item" : "vira-knob-btn"}
            style={{
              padding: "8px 16px",
              borderRadius: 999,
              border: isApplied ? `1px solid ${t.border}` : "none",
              background: isApplied ? "#FAF9D7" : t.goldFoil,
              color: isApplied ? "#111111" : t.goldText,
              fontSize: "0.78rem",
              fontWeight: 700,
              cursor: isBusy ? "wait" : "pointer",
              opacity: isBusy ? 0.65 : 1,
            }}
          >
            {isBusy ? "Applying..." : isApplied ? "Applied ✓" : "Apply to App"}
          </button>
        ) : (
          <a
            href="/studio"
            className="vira-hover-item"
            style={{
              padding: "8px 16px",
              borderRadius: 999,
              border: `1px solid ${t.border}`,
              color: t.text,
              fontSize: "0.78rem",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Preview
          </a>
        )}
        {onToggleStatus && (
          <button
            type="button"
            disabled={isBusy}
            onClick={() => onToggleStatus(item)}
            className="vira-hover-item"
            style={{
              padding: "8px 16px",
              borderRadius: 999,
              border: `1px solid ${t.border}`,
              background: t.bg,
              color: t.text,
              fontSize: "0.78rem",
              fontWeight: 600,
              cursor: isBusy ? "wait" : "pointer",
              opacity: isBusy ? 0.65 : 1,
            }}
          >
            {isBusy ? "..." : isActive ? "Pause" : "Enable"}
          </button>
        )}
      </div>
    </article>
  );
}
