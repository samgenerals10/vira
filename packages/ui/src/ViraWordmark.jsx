"use client";

/**
 * Official VIRA geometric wordmark with the designed hollow 'A' + Champagne Gold triangle.
 * Used everywhere the VIRA logo appears (navbar, mobile header, animated loader, banner).
 */
export function ViraWordmark({ height = 16, theme = "white", className = "" }) {
  const isBlack = theme === "black" || theme === "night";
  const ink = isBlack ? "#F5F3EF" : "#0A0A0A";
  const width = Math.round(height * (220 / 52));

  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 220 52"
      fill="none"
      aria-label="VIRA"
      style={{ display: "inline-block", flexShrink: 0 }}
    >
      {/* V */}
      <path d="M10 8 L26 44 L42 8" stroke={ink} strokeWidth="6.5" strokeLinecap="square" strokeLinejoin="miter" />
      {/* I */}
      <path d="M68 8 V44" stroke={ink} strokeWidth="6.5" strokeLinecap="square" />
      {/* R */}
      <path d="M96 44 V8 H118 C126 8 130 13 130 19 C130 25 126 29 118 29 H96 M114 29 L131 44" stroke={ink} strokeWidth="6.5" strokeLinecap="square" strokeLinejoin="miter" />
      {/* A — hollow chevron + Champagne Gold triangle inside */}
      <path d="M156 44 L178 9 L200 44" stroke={ink} strokeWidth="6.5" strokeLinecap="square" strokeLinejoin="miter" />
      <polygon points="178,27 169,44 187,44" fill="#C5A46D" />
    </svg>
  );
}
