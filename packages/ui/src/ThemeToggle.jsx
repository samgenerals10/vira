"use client";

/**
 * Two-sided segmented White | Black toggle pill matching Nano Banana's Enigma mockup.
 */
export function ThemeToggle({ theme = "white", onToggle }) {
  const isBlack = theme === "black" || theme === "night";

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${isBlack ? "White" : "Black"} mode`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: 3,
        borderRadius: 999,
        border: `1px solid ${isBlack ? "#2A2A2A" : "#E6E6E6"}`,
        background: isBlack ? "#151515" : "#F7F7F7",
        cursor: "pointer",
        gap: 2,
      }}
    >
      <span
        style={{
          padding: "4px 12px",
          borderRadius: 999,
          fontSize: "0.76rem",
          fontWeight: 600,
          background: !isBlack ? "#FFFFFF" : "transparent",
          color: !isBlack ? "#111111" : "#888888",
          boxShadow: !isBlack ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
          transition: "all 180ms ease",
        }}
      >
        White
      </span>
      <span
        style={{
          padding: "4px 12px",
          borderRadius: 999,
          fontSize: "0.76rem",
          fontWeight: 600,
          background: isBlack ? "#2A2A2A" : "transparent",
          color: isBlack ? "#FFFFFF" : "#666666",
          boxShadow: isBlack ? "0 1px 3px rgba(0,0,0,0.25)" : "none",
          transition: "all 180ms ease",
        }}
      >
        Black
      </span>
    </button>
  );
}
