"use client";

import { ViraWordmark } from "./ViraWordmark";

/**
 * Transparent 5-second VIRA Animated Logo matching VIRA Golden Logo Reveal Animation.gif:
 * Loops continuously by default (loop = true) with zero background box.
 */
export function ViraAnimatedLogo({ size = 110, theme = "white", loop = true }) {
  const isBlack = theme === "black" || theme === "night";
  const ink = isBlack ? "#F5F3EF" : "#0A0A0A";
  const animClass = loop ? "vira-logo-loop" : "vira-logo-once";

  return (
    <div
      className={animClass}
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        gap: Math.round(size * 0.14),
        background: "transparent",
      }}
    >
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-label="VIRA Animated Mark">
        <path
          className="vira-anim-frame"
          d="M54 14 H14 V86 H86 V46"
          stroke={ink}
          strokeWidth="9"
          strokeLinecap="square"
          pathLength="100"
        />
        <path
          className="vira-anim-corner"
          d="M62 14 H86 V38"
          stroke="#C5A46D"
          strokeWidth="10"
          strokeLinecap="square"
          pathLength="100"
        />
      </svg>

      <ViraWordmark height={Math.round(size * 0.34)} theme={theme} className="vira-anim-wordmark" />
    </div>
  );
}
