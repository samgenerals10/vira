"use client";

import Link from "next/link";
import { ViraMark } from "./ViraMark";
import { ViraWordmark } from "./ViraWordmark";
import { ThemeToggle } from "./ThemeToggle";
import { VIRA_THEMES } from "@vira/core";

const SURFACES = [
  { id: "portfolio", label: "Portfolio", href: "/" },
  { id: "explore", label: "Explore", href: "/explore" },
  { id: "system", label: "System", href: "/system" },
];

/**
 * Mobile-ONLY Top Header (< 768px). Hidden on Tablet/Desktop.
 */
export function MobileTopHeader({ ownerName = "Samuel A. Mensah", current = "portfolio", theme = "white", onToggleTheme }) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  return (
    <header
      className="vira-mobile-only"
      style={{
        padding: "12px 16px",
        background: t.surface,
        borderBottom: `1px solid ${t.border}`,
        position: "sticky",
        top: 0,
        zIndex: 30,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <Link href="/" prefetch={true} style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <ViraMark size={22} theme={theme} />
          <div>
            <div style={{ fontSize: "0.84rem", fontWeight: 700, color: t.text }}>{ownerName}</div>
            <div style={{ fontSize: "0.66rem", color: "#C5A46D", fontWeight: 700, letterSpacing: "0.08em" }}>● VIRA</div>
          </div>
        </Link>
        {onToggleTheme && <ThemeToggle theme={theme} onToggle={onToggleTheme} />}
      </div>
      <div style={{ display: "flex", gap: 18, marginTop: 10, overflowX: "auto" }}>
        {SURFACES.map((s) => {
          const active = current === s.id;
          return (
            <Link
              key={s.id}
              href={s.href}
              prefetch={true}
              className="vira-nav-underline"
              data-active={active ? "true" : "false"}
              style={{
                color: active ? "#06B6D4" : t.text,
                fontWeight: active ? 700 : 500,
                fontSize: "0.82rem",
              }}
            >
              {s.label}
            </Link>
          );
        })}
      </div>
    </header>
  );
}

/**
 * Mobile-ONLY Sculpted Bottom Nav with Concave U-Notch & Floating Gold Foil Orb (< 768px).
 * Hidden automatically on Tablet & Desktop screens.
 */
export function SculptedBottomNav({
  items = ["Home", "Work", "Feed", "Menu"],
  activeItem = "Home",
  onSelect,
  onOrbClick,
  theme = "white",
}) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  const isBlack = t.mode === "black";
  const left = items.slice(0, 2);
  const right = items.slice(2, 4);

  return (
    <nav
      className="vira-mobile-only"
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
          boxShadow: "0 14px 36px rgba(0,0,0,0.22)",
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
              background: isBlack ? "#FFFFFF" : "#111111",
              color: isBlack ? "#111111" : "#FFFFFF",
              border: `4px solid ${t.bg}`,
              fontSize: "1.4rem",
              fontWeight: 700,
              cursor: "pointer",
              marginTop: -26,
              boxShadow: "0 10px 24px rgba(0, 0, 0, 0.25)",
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
 * Unified Desktop/Tablet Top Navbar (>= 768px) supporting Stitch, Subframe, Figma & Nano Banana designs.
 * Hidden on Mobile (< 768px) where MobileTopHeader + SculptedBottomNav take over.
 */
export function ViraNavbar({
  variant = "nav-liquid-mercury-foil",
  current = "portfolio",
  theme = "white",
  onToggleTheme,
}) {
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  const isBlack = t.mode === "black";

  // 1. Nano Banana: Liquid Mercury & Champagne Gold Solid Pill
  if (variant === "nav-liquid-mercury-foil" || variant === "nav-liquid-glass") {
    return (
      <div className="vira-desktop-only" style={{ padding: "10px 0 6px", position: "sticky", top: 0, zIndex: 30, width: "100%" }}>
        <div
          style={{
            width: "100%",
            padding: "10px 24px",
            borderRadius: 0,
            background: isBlack ? "#121212" : "#FAF8F3",
            borderTop: "1px solid rgba(197, 164, 109, 0.45)",
            borderBottom: "1px solid rgba(197, 164, 109, 0.55)",
            boxShadow: isBlack ? "0 8px 24px rgba(0,0,0,0.45)" : "0 8px 24px rgba(0,0,0,0.06)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            boxSizing: "border-box",
          }}
        >
          <Link href="/" prefetch={true} style={{ display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <ViraMark size={26} theme={theme} animated loop />
            <div style={{ lineHeight: 1.15 }}>
              <ViraWordmark height={15} theme={theme} />
              <div style={{ fontSize: "0.62rem", color: isBlack ? "#C5A46D" : "#5A564E", letterSpacing: "0.02em", marginTop: 2 }}>Verified Identity of Résumé and Achievement</div>
            </div>
          </Link>

          <nav style={{ display: "flex", alignItems: "center", gap: 28 }}>
            {SURFACES.map((s) => {
              const active = current === s.id;
              return (
                <Link
                  key={s.id}
                  href={s.href}
                  prefetch={true}
                  className="vira-nav-underline"
                  data-active={active ? "true" : "false"}
                  style={{
                    color: active ? t.text : t.muted,
                    fontWeight: active ? 700 : 500,
                    fontSize: "0.9rem",
                  }}
                >
                  {s.label}
                </Link>
              );
            })}
          </nav>

          {onToggleTheme && <ThemeToggle theme={theme} onToggle={onToggleTheme} />}
        </div>
      </div>
    );
  }

  // 2. Nano Banana: 3D Layered Glass Deck
  if (variant === "nav-3d-glass-deck") {
    return (
      <div className="vira-desktop-only" style={{ padding: "8px 0 10px", width: "100%" }}>
        <div
          style={{
            width: "100%",
            padding: "12px 24px",
            background: t.surface,
            borderTop: `1px solid ${t.border}`,
            borderBottom: `1px solid ${t.border}`,
            boxShadow: `0 6px 0px ${isBlack ? "#2A2419" : "#DFBF7A"}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxSizing: "border-box",
          }}
        >
          <Link href="/" prefetch={true} style={{ display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <ViraMark size={24} theme={theme} animated loop />
            <div style={{ lineHeight: 1.15 }}>
              <ViraWordmark height={14} theme={theme} />
              <div style={{ fontSize: "0.62rem", color: isBlack ? "#C5A46D" : "#5A564E", marginTop: 2 }}>Verified Identity of Résumé and Achievement</div>
            </div>
          </Link>
          <nav style={{ display: "flex", gap: 24 }}>
            {SURFACES.map((s) => {
              const active = current === s.id;
              return (
                <Link
                  key={s.id}
                  href={s.href}
                  prefetch={true}
                  className="vira-nav-underline"
                  data-active={active ? "true" : "false"}
                  style={{
                    color: active ? t.text : t.muted,
                    fontWeight: 700,
                    fontSize: "0.86rem",
                  }}
                >
                  {s.label}
                </Link>
              );
            })}
          </nav>
          {onToggleTheme && <ThemeToggle theme={theme} onToggle={onToggleTheme} />}
        </div>
      </div>
    );
  }

  // 3. Nano Banana / Stitch: Orbital Corner Arc
  if (variant === "nav-orbital-arc") {
    return (
      <div className="vira-desktop-only" style={{ padding: "12px 24px", borderBottom: `1px solid ${t.border}`, background: t.surface, width: "100%", boxSizing: "border-box" }}>
        <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link href="/" prefetch={true} style={{ display: "inline-flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
            <span style={{ padding: 6, borderRadius: "50%", border: "1px dashed #C5A46D" }}>
              <ViraMark size={20} theme={theme} animated loop />
            </span>
            <div style={{ lineHeight: 1.15 }}>
              <ViraWordmark height={14} theme={theme} />
              <div style={{ fontSize: "0.62rem", color: isBlack ? "#C5A46D" : "#5A564E", marginTop: 2 }}>Verified Identity of Résumé and Achievement</div>
            </div>
          </Link>
          <nav style={{ display: "flex", alignItems: "center", gap: 24 }}>
            {SURFACES.map((s) => {
              const active = current === s.id;
              return (
                <Link
                  key={s.id}
                  href={s.href}
                  prefetch={true}
                  className="vira-nav-underline"
                  data-active={active ? "true" : "false"}
                  style={{
                    color: active ? t.text : t.muted,
                    fontWeight: active ? 700 : 500,
                    fontSize: "0.86rem",
                  }}
                >
                  {s.label}
                </Link>
              );
            })}
          </nav>
          {onToggleTheme && <ThemeToggle theme={theme} onToggle={onToggleTheme} />}
        </div>
      </div>
    );
  }

  // 4. Pill-in-Pill
  if (variant === "nav-pill-in-pill") {
    return (
      <div className="vira-desktop-only" style={{ padding: "12px 24px", background: t.bg, borderBottom: `1px solid ${t.border}`, width: "100%", boxSizing: "border-box" }}>
        <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link href="/" prefetch={true} style={{ display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <ViraMark size={24} theme={theme} animated loop />
            <div style={{ lineHeight: 1.15 }}>
              <ViraWordmark height={14} theme={theme} />
              <div style={{ fontSize: "0.62rem", color: isBlack ? "#C5A46D" : "#5A564E", marginTop: 2 }}>Verified Identity of Résumé and Achievement</div>
            </div>
          </Link>
          <nav style={{ display: "flex", alignItems: "center", gap: 24 }}>
            {SURFACES.map((s) => {
              const active = current === s.id;
              return (
                <Link
                  key={s.id}
                  href={s.href}
                  prefetch={true}
                  className="vira-nav-underline"
                  data-active={active ? "true" : "false"}
                  style={{
                    color: active ? t.text : t.muted,
                    fontWeight: 700,
                    fontSize: "0.86rem",
                  }}
                >
                  {s.label}
                </Link>
              );
            })}
          </nav>
          {onToggleTheme && <ThemeToggle theme={theme} onToggle={onToggleTheme} />}
        </div>
      </div>
    );
  }

  // 5. Default / Notched Folder Tab (with solid Champagne Gold header)
  return (
    <div className="vira-desktop-only" style={{ background: t.goldFoil, padding: "12px 24px 0", width: "100%", boxSizing: "border-box" }}>
      <div style={{ width: "100%" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
          <Link href="/" prefetch={true} style={{ display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <ViraMark size={24} theme="white" animated loop />
            <div style={{ lineHeight: 1.15 }}>
              <ViraWordmark height={15} theme="white" />
              <div style={{ fontSize: "0.62rem", color: "#2A2419", marginTop: 2 }}>Verified Identity of Résumé and Achievement</div>
            </div>
          </Link>
          {onToggleTheme && <ThemeToggle theme={theme} onToggle={onToggleTheme} />}
        </div>
        <nav style={{ display: "flex", gap: 18, paddingBottom: 6 }}>
          {SURFACES.map((s) => {
            const active = current === s.id;
            return (
              <Link
                key={s.id}
                href={s.href}
                prefetch={true}
                className="vira-nav-underline"
                data-active={active ? "true" : "false"}
                style={{
                  color: active ? "#0A0A0A" : "#FFFFFF",
                  fontWeight: 700,
                  fontSize: "0.86rem",
                }}
              >
                {s.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

/**
 * Legacy alias kept so existing imports keep working cleanly.
 */
export const SurfaceSwitcherBar = ViraNavbar;
