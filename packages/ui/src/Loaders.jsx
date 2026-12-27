"use client";

import { VIRA_THEMES } from "@vira/core";
import { ViraAnimatedLogo } from "./ViraAnimatedLogo";

/**
 * Multi-variant VIRA Loader primitives (honouring reduced-motion).
 */
export function ViraLoader({ variant = "loader-vira-corner-5s", theme = "white", label = "Loading VIRA..." }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;

  if (variant === "loader-hairline-progress") {
    return (
      <div role="status" aria-label={label} style={{ width: "100%", padding: "8px 0" }}>
        <div style={{ height: 3, background: t.border, borderRadius: 2, overflow: "hidden" }}>
          <div style={{ width: "62%", height: "100%", background: t.goldFoil }} />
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
          width: "100%",
        }}
      >
        <div style={{ height: 14, width: "45%", borderRadius: 6, background: t.surfaceAlt }} />
        <div style={{ height: 12, width: "85%", borderRadius: 6, background: t.surfaceAlt }} />
      </div>
    );
  }

  return (
    <div role="status" aria-label={label} style={{ display: "inline-flex", justifyContent: "center", padding: 8 }}>
      <ViraAnimatedLogo size={54} theme={theme} loop />
    </div>
  );
}
