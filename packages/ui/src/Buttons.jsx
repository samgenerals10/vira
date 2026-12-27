"use client";

import { VIRA_THEMES } from "@vira/core";

/**
 * Multi-variant VIRA Button primitives with metallic Champagne Gold Foil.
 */
export function ViraButton({ variant = "btn-magnetic-primary", children, onClick, href, theme = "white" }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  const isBlack = t.mode === "black";

  const styles = {
    "btn-magnetic-primary": {
      background: t.goldFoil,
      color: "#0A0A0A",
      border: "1px solid rgba(247, 232, 194, 0.7)",
      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.55), 0 6px 18px rgba(197,164,109,0.28)",
      borderRadius: 10,
    },
    "btn-editorial-outline": {
      background: "transparent",
      color: t.text,
      border: `1px solid ${isBlack ? "#3A3A3A" : "#C9C2B4"}`,
      borderRadius: 10,
    },
    "btn-ghost-underline": {
      background: "transparent",
      color: "#A88444",
      border: "none",
      borderBottom: "1.5px solid #C5A46D",
      borderRadius: 0,
      paddingLeft: 0,
      paddingRight: 0,
    },
    "btn-pill-elevated": {
      background: t.text,
      color: t.bg,
      border: "none",
      borderRadius: 999,
    },
    "btn-icon-square": {
      background: t.surface,
      color: t.text,
      border: `1px solid ${t.border}`,
      borderRadius: 10,
      width: 40,
      height: 40,
      padding: 0,
      justifyContent: "center",
    },
  };

  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: "10px 18px",
    fontSize: "0.875rem",
    fontWeight: 700,
    cursor: "pointer",
    textDecoration: "none",
    transition: "transform 160ms ease, opacity 160ms ease",
    ...styles[variant],
  };

  if (href) {
    return (
      <a href={href} style={base}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} style={base}>
      {children}
    </button>
  );
}
