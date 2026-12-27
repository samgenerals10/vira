"use client";

import { VIRA_THEMES } from "@vira/core";

/**
 * Multi-variant VIRA Button primitives — Solid Champagne Gold (#C5A46D)
 * with tactile outset knob elevation (no inset foil) and animated hover.
 */
export function ViraButton({ variant = "btn-magnetic-primary", children, onClick, href, theme = "white" }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  const isBlack = t.mode === "black";
  const isPrimary = variant === "btn-magnetic-primary";

  const styles = {
    "btn-magnetic-primary": {
      background: "#C5A46D",
      color: "#0A0A0A",
      border: "1px solid #B08E56",
      borderRadius: 10,
    },
    "btn-editorial-outline": {
      background: t.bg,
      color: t.text,
      border: `1px solid ${isBlack ? "#3A3A3A" : "#C9C2B4"}`,
      boxShadow: `0 3px 0 ${isBlack ? "#2C2C2C" : "#D6CFC2"}`,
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
      boxShadow: "0 4px 0 rgba(0,0,0,0.28)",
      borderRadius: 999,
    },
    "btn-icon-square": {
      background: t.surface,
      color: t.text,
      border: `1px solid ${t.border}`,
      boxShadow: `0 3px 0 ${t.border}`,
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
    ...styles[variant],
  };

  const cls = isPrimary ? "vira-knob-btn" : "vira-hover-item";

  if (href) {
    return (
      <a href={href} className={cls} style={base}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls} style={base}>
      {children}
    </button>
  );
}
