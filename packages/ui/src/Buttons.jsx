"use client";

/**
 * Multi-variant VIRA Button primitives (Day & Night aware).
 */
export function ViraButton({ variant = "btn-magnetic-primary", children, onClick, href, theme = "night" }) {
  const isDay = theme === "day";
  const styles = {
    "btn-magnetic-primary": {
      background: "#C5A46D",
      color: "#0A0A0A",
      border: "1px solid #C5A46D",
      borderRadius: 8,
    },
    "btn-editorial-outline": {
      background: "transparent",
      color: isDay ? "#0A0A0A" : "#F5F3EF",
      border: `1px solid ${isDay ? "#0A0A0A" : "#3A3A3A"}`,
      borderRadius: 8,
    },
    "btn-ghost-underline": {
      background: "transparent",
      color: "#C5A46D",
      border: "none",
      borderBottom: "1px solid #C5A46D",
      borderRadius: 0,
      paddingLeft: 0,
      paddingRight: 0,
    },
    "btn-pill-elevated": {
      background: isDay ? "#0A0A0A" : "#F5F3EF",
      color: isDay ? "#F5F3EF" : "#0A0A0A",
      border: "none",
      borderRadius: 999,
    },
    "btn-icon-square": {
      background: isDay ? "#FFFFFF" : "#171717",
      color: isDay ? "#0A0A0A" : "#F5F3EF",
      border: `1px solid ${isDay ? "#DED8CC" : "#2C2C2C"}`,
      borderRadius: 8,
      width: 40,
      height: 40,
      padding: 0,
      justifyContent: "center",
    },
  };

  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: "10px 18px",
    fontSize: "0.875rem",
    fontWeight: 600,
    cursor: "pointer",
    textDecoration: "none",
    transition: "transform 160ms ease, opacity 160ms ease",
    ...styles[variant],
  };

  if (href) {
    return (
      <a href={href} style={base}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} style={base}>
      {children}
    </button>
  );
}
