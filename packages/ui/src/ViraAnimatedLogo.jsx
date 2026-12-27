"use client";

/**
 * Transparent 5-second VIRA Animated Logo matching VIRA Golden Logo Reveal Animation.gif:
 * 0-1s: Champagne-gold L-corner draws
 * 1-2.5s: Main frame sweeps around with clean gap
 * 2.5-3.5s: Custom V I R A wordmark (with gold triangle inside A) reveals
 * 3.5-5s: Holds cleanly with zero background box
 */
export function ViraAnimatedLogo({ size = 110, theme = "white", loop = false }) {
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
        <defs>
          <linearGradient id="viraAnimGold" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F7E8C2" />
            <stop offset="35%" stopColor="#DFBF7A" />
            <stop offset="70%" stopColor="#C5A46D" />
            <stop offset="100%" stopColor="#A88444" />
          </linearGradient>
        </defs>
        <path
          className="vira-anim-frame"
          d="M55 14 H14 V86 H86 V45"
          stroke={ink}
          strokeWidth="9"
          strokeLinecap="square"
          pathLength="100"
        />
        <path
          className="vira-anim-corner"
          d="M63 14 H86 V37"
          stroke="url(#viraAnimGold)"
          strokeWidth="9.5"
          strokeLinecap="square"
          pathLength="100"
        />
      </svg>

      {/* Custom V I R A wordmark with Champagne Gold triangle inside A */}
      <svg
        className="vira-anim-wordmark"
        width={Math.round(size * 1.45)}
        height={Math.round(size * 0.34)}
        viewBox="0 0 220 52"
        fill="none"
        aria-label="VIRA"
      >
        {/* V */}
        <path d="M10 8 L26 44 L42 8" stroke={ink} strokeWidth="6.5" strokeLinecap="square" strokeLinejoin="miter" />
        {/* I */}
        <path d="M68 8 V44" stroke={ink} strokeWidth="6.5" strokeLinecap="square" />
        {/* R */}
        <path d="M96 44 V8 H118 C126 8 130 13 130 19 C130 25 126 29 118 29 H96 M114 29 L131 44" stroke={ink} strokeWidth="6.5" strokeLinecap="square" strokeLinejoin="miter" />
        {/* A (hollow chevron + gold triangle inside) */}
        <path d="M156 44 L178 9 L200 44" stroke={ink} strokeWidth="6.5" strokeLinecap="square" strokeLinejoin="miter" />
        <polygon points="178,27 169,44 187,44" fill="#C5A46D" />
      </svg>
    </div>
  );
}
