"use client";

/**
 * Unlettered VIRA square frame + champagne-gold top-right corner mark.
 * Adapts automatically to Day (Ivory) and Night (Obsidian) themes.
 */
export function ViraMark({ size = 28, theme = "night" }) {
  const frameColor = theme === "day" ? "#0A0A0A" : "#F5F3EF";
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
