"use client";

import { ViraMark } from "./ViraMark";
import { ThemeToggle } from "./ThemeToggle";
import { VIRA_THEMES } from "@vira/core";

/**
 * Unified clickable surface switcher (Portfolio · Studio · ERP · Account)
 * so users never have to memorize URLs.
 */
export function SurfaceSwitcherBar({ current = "portfolio", theme = "night", onToggleTheme }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.night;
  const surfaces = [
    { id: "portfolio", label: "Portfolio", href: "/" },
    { id: "studio", label: "Studio", href: "/studio" },
    { id: "erp", label: "ERP", href: "/erp" },
    { id: "login", label: "Account", href: "/login" },
  ];

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px 18px",
        background: t.surface,
        borderBottom: `1px solid ${t.border}`,
        gap: 10,
        flexWrap: "wrap",
      }}
    >
      <a href="/" style={{ display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
        <ViraMark size={22} theme={theme} />
        <span style={{ fontWeight: 800, color: t.text, letterSpacing: "0.08em", fontSize: "0.88rem" }}>VIRA</span>
      </a>

      <nav
        aria-label="Unified Surface Switcher"
        style={{
          display: "inline-flex",
          padding: 3,
          borderRadius: 999,
          background: t.bg,
          border: `1px solid ${t.border}`,
          gap: 3,
        }}
      >
        {surfaces.map((s) => {
          const active = current === s.id;
          return (
            <a
              key={s.id}
              href={s.href}
              style={{
                padding: "6px 14px",
                borderRadius: 999,
                background: active ? t.gold : "transparent",
                color: active ? "#0A0A0A" : t.muted,
                fontWeight: active ? 700 : 600,
                fontSize: "0.8rem",
                textDecoration: "none",
              }}
            >
              {s.label}
            </a>
          );
        })}
      </nav>

      {onToggleTheme && <ThemeToggle theme={theme} onToggle={onToggleTheme} />}
    </div>
  );
}

/**
 * Mobile Top Header (390px+) + Day/Night Toggle.
 */
export function MobileTopHeader({ ownerName = "Samuel A. Mensah", theme = "night", onToggleTheme }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.night;
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "14px 20px",
        background: t.surface,
        borderBottom: `1px solid ${t.border}`,
        position: "sticky",
        top: 0,
        zIndex: 30,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <ViraMark size={24} theme={theme} />
        <div>
          <div style={{ fontSize: "0.85rem", fontWeight: 700, color: t.text }}>{ownerName}</div>
          <div style={{ fontSize: "0.68rem", color: t.gold, letterSpacing: "0.1em" }}>● ACCRA · AVAILABLE</div>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {onToggleTheme && <ThemeToggle theme={theme} onToggle={onToggleTheme} />}
      </div>
    </header>
  );
}

/**
 * Sculpted Bottom Nav with Concave U-Notch & Floating Champagne Gold Orb (Mobile).
 */
export function SculptedBottomNav({
  items = ["Home", "Work", "Feed", "Menu"],
  activeItem = "Home",
  onSelect,
  onOrbClick,
  theme = "night",
}) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.night;
  const left = items.slice(0, 2);
  const right = items.slice(2, 4);

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      style={{
        position: "fixed",
        bottom: 14,
        left: "50%",
        transform: "translateX(-50%)",
        width: "min(360px, calc(100% - 28px))",
        zIndex: 40,
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 72px 1fr 1fr",
          alignItems: "center",
          height: 64,
          padding: "0 12px",
          borderRadius: 32,
          background: t.surface,
          border: `1px solid ${t.border}`,
          boxShadow: "0 14px 36px rgba(0,0,0,0.35)",
          position: "relative",
        }}
      >
        {left.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onSelect?.(item)}
            style={{
              background: "none",
              border: "none",
              color: activeItem === item ? t.gold : t.muted,
              fontWeight: activeItem === item ? 700 : 500,
              fontSize: "0.78rem",
              cursor: "pointer",
            }}
          >
            {item}
          </button>
        ))}

        <div style={{ display: "flex", justifyContent: "center" }}>
          <button
            type="button"
            onClick={onOrbClick}
            aria-label="Quick Action"
            style={{
              width: 54,
              height: 54,
              borderRadius: "50%",
              background: t.gold,
              color: "#0A0A0A",
              border: `4px solid ${t.bg}`,
              fontSize: "1.4rem",
              fontWeight: 700,
              cursor: "pointer",
              marginTop: -26,
              boxShadow: "0 8px 22px rgba(197,164,109,0.45)",
            }}
          >
            +
          </button>
        </div>

        {right.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onSelect?.(item)}
            style={{
              background: "none",
              border: "none",
              color: activeItem === item ? t.gold : t.muted,
              fontWeight: activeItem === item ? 700 : 500,
              fontSize: "0.78rem",
              cursor: "pointer",
            }}
          >
            {item}
          </button>
        ))}
      </div>
    </nav>
  );
}

/**
 * Multi-variant VIRA Navbar supporting all approved Pinterest-flair styles
 * across Day & Night themes.
 */
export function ViraNavbar({
  variant = "nav-notched-folder",
  tabs = ["Overview", "Projects", "Feed", "Timeline"],
  activeTab = "Overview",
  onTabChange,
  theme = "night",
  onToggleTheme,
}) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.night;

  if (variant === "nav-pill-in-pill") {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 20px",
          background: t.bg,
          borderBottom: `1px solid ${t.border}`,
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <ViraMark size={24} theme={theme} />
          <span style={{ fontWeight: 700, color: t.text }}>VIRA</span>
        </div>
        <div
          style={{
            display: "inline-flex",
            padding: 4,
            borderRadius: 999,
            background: t.surface,
            border: `1px solid ${t.border}`,
            gap: 4,
          }}
        >
          {tabs.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onTabChange?.(tab)}
                style={{
                  padding: "7px 16px",
                  borderRadius: 999,
                  border: "none",
                  background: active ? t.gold : "transparent",
                  color: active ? "#0A0A0A" : t.muted,
                  fontWeight: active ? 700 : 500,
                  fontSize: "0.82rem",
                  cursor: "pointer",
                }}
              >
                {tab}
              </button>
            );
          })}
        </div>
        {onToggleTheme && <ThemeToggle theme={theme} onToggle={onToggleTheme} />}
      </div>
    );
  }

  if (variant === "nav-liquid-glass") {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          margin: "12px auto",
          padding: "10px 20px",
          maxWidth: 980,
          borderRadius: 999,
          background: theme === "day" ? "rgba(255,255,255,0.78)" : "rgba(23,23,23,0.78)",
          backdropFilter: "blur(14px)",
          border: `1px solid ${t.gold}`,
          boxShadow: "0 10px 30px rgba(0,0,0,0.22)",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <ViraMark size={22} theme={theme} />
          <span style={{ fontWeight: 700, color: t.text, fontSize: "0.9rem" }}>VIRA</span>
        </div>
        <div style={{ display: "flex", gap: 18 }}>
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => onTabChange?.(tab)}
              style={{
                background: "none",
                border: "none",
                color: activeTab === tab ? t.gold : t.muted,
                fontWeight: activeTab === tab ? 700 : 500,
                fontSize: "0.84rem",
                cursor: "pointer",
              }}
            >
              {activeTab === tab ? `● ${tab}` : tab}
            </button>
          ))}
        </div>
        {onToggleTheme && <ThemeToggle theme={theme} onToggle={onToggleTheme} />}
      </div>
    );
  }

  // Default: nav-notched-folder (Sculpted curved folder tab merging into page)
  return (
    <div style={{ background: t.gold, paddingTop: 12, paddingLeft: 16, paddingRight: 16 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <ViraMark size={24} theme="day" />
          <span style={{ fontWeight: 800, color: "#0A0A0A", letterSpacing: "0.08em" }}>VIRA</span>
        </div>
        {onToggleTheme && <ThemeToggle theme={theme} onToggle={onToggleTheme} />}
      </div>
      <div style={{ display: "flex", gap: 6, overflowX: "auto" }}>
        {tabs.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => onTabChange?.(tab)}
              style={{
                padding: "10px 18px",
                border: "none",
                borderTopLeftRadius: 16,
                borderTopRightRadius: 16,
                background: active ? t.bg : "transparent",
                color: active ? t.text : "#0A0A0A",
                fontWeight: active ? 700 : 600,
                fontSize: "0.85rem",
                cursor: "pointer",
              }}
            >
              {tab}
            </button>
          );
        })}
      </div>
    </div>
  );
}
