"use client";

/**
 * White (default) <-> Black theme toggle button.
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
        gap: 6,
        padding: "6px 12px",
        borderRadius: 999,
        border: `1px solid ${isBlack ? "#2C2C2C" : "#E3DDD2"}`,
        background: isBlack ? "#171717" : "#FFFFFF",
        color: isBlack ? "#F5F3EF" : "#0A0A0A",
        fontSize: "0.78rem",
        fontWeight: 700,
        cursor: "pointer",
      }}
    >
      <span>{isBlack ? "☾ Black" : "☀ White"}</span>
    </button>
  );
}
