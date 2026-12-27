"use client";

import { useEffect, useState } from "react";

export const VIRA_PORTFOLIO_EFFECTS = [
  { key: "effect-none", label: "Static / Clean (Default)" },
  { key: "effect-flashlight-mode", label: "Flashlight Mode (Cursor Spotlight)" },
  { key: "effect-pond-ripple", label: "Pond Ripple (Click Waves)" },
  { key: "effect-pool-scroll", label: "Pool Scroll (Fluid Progress)" },
  { key: "effect-sunset-scroll", label: "Sunset Scroll (Ambient Glow)" },
  { key: "effect-follow-text", label: "Follow Text (Cursor Tag)" },
  { key: "effect-photo-trail", label: "Photo Trail (Pointer Wake)" },
  { key: "effect-silk-page", label: "Silk Page (Smooth Glide)" },
  { key: "effect-glass-shatter", label: "Glass Shatter (Prism Edge)" },
  { key: "effect-book-flip", label: "Book Flip (Editorial 3D)" },
  { key: "effect-liquid-glass", label: "Liquid Glass (Refractive Sheen)" },
];

/**
 * VIRA 10-Effect Portfolio Engine with automatic `prefers-reduced-motion` fallback.
 */
export function ViraEffectLayer({ effectKey = "effect-none", active = true }) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [scrollPct, setScrollPct] = useState(0);
  const [ripples, setRipples] = useState([]);
  const [trail, setTrail] = useState([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    if (!active || reducedMotion || effectKey === "effect-none") return;

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (effectKey === "effect-photo-trail") {
        const id = Date.now() + Math.random();
        setTrail((prev) => [...prev.slice(-7), { id, x: e.clientX, y: e.clientY }]);
      }
    };

    const onScroll = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(100, Math.round((window.scrollY / max) * 100)));
    };

    const onClick = (e) => {
      if (effectKey !== "effect-pond-ripple") return;
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 750);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("click", onClick);
    };
  }, [active, effectKey, reducedMotion]);

  if (!active || reducedMotion || effectKey === "effect-none") return null;

  return (
    <div aria-hidden="true" style={{ pointerEvents: "none", position: "fixed", inset: 0, zIndex: 25, overflow: "hidden" }}>
      {effectKey === "effect-flashlight-mode" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(280px circle at ${pos.x}px ${pos.y}px, rgba(109, 74, 255, 0.14), transparent 72%)`,
          }}
        />
      )}

      {effectKey === "effect-pool-scroll" && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 3, background: "rgba(109,74,255,0.12)" }}>
          <div style={{ width: `${scrollPct}%`, height: "100%", background: "linear-gradient(90deg, #6D4AFF, #C5A46D)", transition: "width 120ms linear" }} />
        </div>
      )}

      {effectKey === "effect-sunset-scroll" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(520px at 85% ${Math.max(10, scrollPct)}%, rgba(197,164,109,0.10), rgba(109,74,255,0.06), transparent 75%)`,
          }}
        />
      )}

      {effectKey === "effect-pond-ripple" &&
        ripples.map((r) => (
          <span
            key={r.id}
            style={{
              position: "fixed",
              left: r.x - 28,
              top: r.y - 28,
              width: 56,
              height: 56,
              borderRadius: "50%",
              border: "2px solid rgba(109, 74, 255, 0.55)",
              animation: "viraRippleOut 720ms ease-out forwards",
            }}
          />
        ))}

      {effectKey === "effect-photo-trail" &&
        trail.map((pt, idx) => (
          <span
            key={pt.id}
            style={{
              position: "fixed",
              left: pt.x - 5,
              top: pt.y - 5,
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: idx % 2 === 0 ? "rgba(109, 74, 255, 0.45)" : "rgba(197, 164, 109, 0.55)",
              transform: `scale(${(idx + 1) / trail.length})`,
              transition: "opacity 220ms ease",
            }}
          />
        ))}

      {effectKey === "effect-follow-text" && pos.x > 0 && (
        <div
          style={{
            position: "fixed",
            left: pos.x + 14,
            top: pos.y + 14,
            padding: "3px 9px",
            borderRadius: 999,
            background: "rgba(15, 14, 23, 0.86)",
            color: "#FFFFFF",
            fontSize: "0.66rem",
            fontWeight: 700,
            letterSpacing: "0.08em",
          }}
        >
          VIRA · VERIFIED
        </div>
      )}

      {(effectKey === "effect-liquid-glass" || effectKey === "effect-glass-shatter") && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              effectKey === "effect-glass-shatter"
                ? "linear-gradient(125deg, rgba(109,74,255,0.04) 0%, transparent 35%, rgba(197,164,109,0.04) 68%, transparent 100%)"
                : "radial-gradient(400px at 20% 20%, rgba(255,255,255,0.08), transparent 70%)",
          }}
        />
      )}

      <style>{`
        @keyframes viraRippleOut {
          from { transform: scale(0.3); opacity: 0.9; }
          to { transform: scale(2.8); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
