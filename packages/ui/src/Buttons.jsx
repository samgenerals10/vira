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
      background: "#6D4AFF",
      color: "#FFFFFF",
      border: "none",
      borderRadius: 999,
      padding: "11px 22px",
    },
    "btn-editorial-outline": {
      background: isBlack ? "rgba(255,255,255,0.1)" : "#FFFFFF",
      color: isBlack ? "#FFFFFF" : "#0F0E17",
      border: `1px solid ${isBlack ? "rgba(255,255,255,0.22)" : t.border}`,
      boxShadow: isBlack
        ? "0 4px 12px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.1)"
        : "0 4px 12px rgba(109,74,255,0.08), inset 0 1px 0 rgba(255,255,255,0.9)",
      borderRadius: 999,
      padding: "11px 22px",
    },
    "btn-ghost-underline": {
      background: "transparent",
      color: "#6D4AFF",
      border: "none",
      borderBottom: "1.5px solid #6D4AFF",
      borderRadius: 0,
      paddingLeft: 0,
      paddingRight: 0,
    },
    "btn-pill-elevated": {
      background: isBlack ? "#EAEAEA" : "#141414",
      color: isBlack ? "#0A0A0A" : "#FFFFFF",
      border: "none",
      boxShadow:
        "0 8px 18px rgba(0,0,0,0.22), 0 3px 6px rgba(0,0,0,0.14), inset 0 1.5px 1px rgba(255,255,255,0.22), inset 0 -2px 4px rgba(0,0,0,0.35)",
      borderRadius: 999,
      padding: "11px 22px",
    },
    "btn-icon-square": {
      background: isBlack ? "#1C1C1C" : "#141414",
      color: "#FFFFFF",
      border: "none",
      boxShadow:
        "0 8px 18px rgba(0,0,0,0.22), 0 3px 6px rgba(0,0,0,0.14), inset 0 1.5px 1px rgba(255,255,255,0.22)",
      borderRadius: 14,
      width: 42,
      height: 42,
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
