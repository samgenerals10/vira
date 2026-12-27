"use client";

import { VIRA_THEMES } from "@vira/core";
import { ViraMark } from "./ViraMark";

/**
 * Multi-variant VIRA Loader primitives (honouring reduced-motion).
 */
export function ViraLoader({ variant = "loader-vira-corner-5s", theme = "night", label = "Loading VIRA..." }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.night;

  if (variant === "loader-hairline-progress") {
    return (
      <div role="status" aria-label={label} style={{ width: "100%", padding: "8px 0" }}>
        <div style={{ height: 2, background: t.border, borderRadius: 2, overflow: "hidden" }}>
          <div style={{ width: "62%", height: "100%", background: t.gold }} />
        </div>
      </div>
    );
  }

  if (variant === "loader-skeleton-shimmer") {
    return (
      <div
        role="status"
        aria-label={label}
        style={{
          padding: 16,
          borderRadius: 16,
          background: t.surface,
          border: `1px solid ${t.border}`,
          display: "grid",
          gap: 10,
        }}
      >
        <div style={{ height: 14, width: "45%", borderRadius: 6, background: t.surfaceAlt }} />
        <div style={{ height: 12, width: "85%", borderRadius: 6, background: t.surfaceAlt }} />
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-label={label}
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        padding: 16,
      }}
    >
      <ViraMark size={38} theme={theme} />
      <span style={{ fontSize: "0.75rem", letterSpacing: "0.24em", fontWeight: 700, color: t.text }}>VIRA</span>
    </div>
  );
}
