"use client";

/**
 * Official VIRA Mark — exact gapped square frame + Champagne Gold top-right L-corner.
 * Animates with the 5-second reveal sequence inside navbars and loaders.
 * Transparent background; adapts to White (#0A0A0A) and Black (#F5F3EF) themes.
 */
export function ViraMark({ size = 28, theme = "white", animated = true }) {
  const isBlack = theme === "black" || theme === "night";
  const frameColor = isBlack ? "#F5F3EF" : "#0A0A0A";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-label="VIRA Mark"
      style={{ display: "inline-block", flexShrink: 0 }}
    >
      <defs>
        <linearGradient id="viraGoldFoilGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F7E8C2" />
          <stop offset="35%" stopColor="#DFBF7A" />
          <stop offset="65%" stopColor="#C5A46D" />
          <stop offset="100%" stopColor="#A88444" />
        </linearGradient>
      </defs>
      <path
        className={animated ? "vira-anim-frame" : undefined}
        d="M35 10 H10 V54 H54 V29"
        stroke={frameColor}
        strokeWidth="6"
        strokeLinecap="square"
        pathLength="100"
      />
      <path
        className={animated ? "vira-anim-corner" : undefined}
        d="M40 10 H54 V24"
        stroke="url(#viraGoldFoilGrad)"
        strokeWidth="6.5"
        strokeLinecap="square"
        pathLength="100"
      />
    </svg>
  );
}
