"use client";

/**
 * Official VIRA Mark — gapped square frame + bright Champagne Gold top-right L-corner.
 * Loops continuously when animated=true so the gold corner & frame reveal stays alive.
 */
export function ViraMark({ size = 28, theme = "white", animated = true, loop = true }) {
  const isBlack = theme === "black" || theme === "night";
  const frameColor = isBlack ? "#F5F3EF" : "#0A0A0A";
  const loopClass = animated ? (loop ? "vira-loop" : "vira-once") : "";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-label="VIRA Mark"
      className={loopClass}
      style={{ display: "inline-block", flexShrink: 0 }}
    >
      <path
        className={animated ? "vira-anim-frame" : undefined}
        d="M34 10 H10 V54 H54 V30"
        stroke={frameColor}
        strokeWidth="6.5"
        strokeLinecap="square"
        pathLength="100"
      />
      <path
        className={animated ? "vira-anim-corner" : undefined}
        d="M40 10 H54 V24"
        stroke="#C5A46D"
        strokeWidth="7.5"
        strokeLinecap="square"
        pathLength="100"
      />
    </svg>
  );
}
