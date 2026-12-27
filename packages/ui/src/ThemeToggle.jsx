"use client";

/**
 * Day / Night theme toggle button.
 */
export function ThemeToggle({ theme, onToggle }) {
  const isDay = theme === "day";
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${isDay ? "Night" : "Day"} mode`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "6px 12px",
        borderRadius: 999,
        border: `1px solid ${isDay ? "#DED8CC" : "#2C2C2C"}`,
        background: isDay ? "#FFFFFF" : "#171717",
        color: isDay ? "#0A0A0A" : "#F5F3EF",
        fontSize: "0.78rem",
        fontWeight: 600,
        cursor: "pointer",
      }}
    >
      <span>{isDay ? "☀ Day" : "☾ Night"}</span>
    </button>
  );
}
