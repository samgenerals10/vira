"use client";

/**
 * Unlettered VIRA square frame + champagne-gold top-right corner mark.
 * Adapts automatically to White (#0A0A0A frame) and Black (#F5F3EF frame) themes.
 */
export function ViraMark({ size = 28, theme = "white" }) {
  const isBlack = theme === "black" || theme === "night";
  const frameColor = isBlack ? "#F5F3EF" : "#0A0A0A";
  const gold = "#C5A46D";
  const corner = Math.round(size * 0.42);

  return (
    <span
      aria-label="VIRA Mark"
      style={{
        position: "relative",
        display: "inline-block",
        width: size,
        height: size,
        border: `2px solid ${frameColor}`,
        boxSizing: "border-box",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          position: "absolute",
          top: -2,
          right: -2,
          width: corner,
          height: corner,
          borderTop: `3px solid ${gold}`,
          borderRight: `3px solid ${gold}`,
          boxSizing: "border-box",
        }}
      />
    </span>
  );
}
