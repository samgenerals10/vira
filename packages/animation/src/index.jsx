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
            background: `radial-gradient(280px circle at ${pos.x}px ${pos.y}px, rgba(197, 164, 109, 0.16), transparent 72%)`,
          }}
        />
      )}

      {effectKey === "effect-pool-scroll" && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 3, background: "rgba(17,17,17,0.1)" }}>
          <div style={{ width: `${scrollPct}%`, height: "100%", background: "linear-gradient(90deg, #111111, #C5A46D)", transition: "width 120ms linear" }} />
        </div>
      )}

      {effectKey === "effect-sunset-scroll" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(520px at 85% ${Math.max(10, scrollPct)}%, rgba(250,249,215,0.22), rgba(197,164,109,0.08), transparent 75%)`,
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
              border: "2px solid rgba(17, 17, 17, 0.45)",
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
              background: idx % 2 === 0 ? "rgba(17, 17, 17, 0.35)" : "rgba(197, 164, 109, 0.55)",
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

/**
 * Global Enigma-style Motion Engine mounted in RootLayout across ALL pages:
 * 1. Frosted Orb 0%->100% reveal on initial session load
 * 2. Top scroll progress indicator
 * 3. Smooth IntersectionObserver scroll-reveal on sections & cards across every route
 */
export function ViraGlobalMotion() {
  const [loaderPct, setLoaderPct] = useState(0);
  const [showLoader, setShowLoader] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    // 1. Frosted Orb 0%->100% reveal (once per browser tab session)
    if (!sessionStorage.getItem("vira_orb_seen")) {
      setShowLoader(true);
      let pct = 0;
      const timer = setInterval(() => {
        pct = Math.min(100, pct + 14);
        setLoaderPct(pct);
        if (pct >= 100) {
          clearInterval(timer);
          sessionStorage.setItem("vira_orb_seen", "1");
          setTimeout(() => setShowLoader(false), 240);
        }
      }, 65);
    }

    // 2. Global scroll progress + Connected Scroll-Linked Section Scaling
    let rafId = 0;
    const updateScrollMotion = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(100, Math.round((window.scrollY / max) * 100)));

      const vh = window.innerHeight || 800;
      const stages = document.querySelectorAll(".vira-scroll-stage");
      stages.forEach((el) => {
        const rect = el.getBoundingClientRect();
        // When leaving top of viewport, smoothly shrink 1 -> 0.91; when entering from bottom, grow 0.93 -> 1
        let scale = 1;
        let opacity = 1;
        if (rect.top < 0) {
          const outRatio = Math.min(1, Math.abs(rect.top) / Math.max(300, rect.height));
          scale = 1 - outRatio * 0.085;
          opacity = 1 - outRatio * 0.28;
        } else if (rect.top > vh * 0.35) {
          const inRatio = Math.min(1, (rect.top - vh * 0.35) / (vh * 0.75));
          scale = 1 - inRatio * 0.06;
          opacity = 1 - inRatio * 0.18;
        }
        el.style.transform = `scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
      });
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScrollMotion);
    };
    updateScrollMotion();
    window.addEventListener("scroll", onScroll, { passive: true });

    // 3. Global scroll-reveal observer for sections & articles across all pages
    const targets = Array.from(document.querySelectorAll("main section, main article"));
    targets.forEach((el) => el.classList.add("vira-reveal-init"));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("vira-reveal-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -16px 0px" },
    );
    targets.forEach((el) => io.observe(el));

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <>
      {/* Top fluid scroll progress hairline */}
      <div aria-hidden="true" style={{ position: "fixed", top: 0, left: 0, right: 0, height: 2.5, zIndex: 70, pointerEvents: "none" }}>
        <div style={{ width: `${scrollPct}%`, height: "100%", background: "linear-gradient(90deg, #111111 0%, #C5A46D 100%)", transition: "width 120ms linear" }} />
      </div>

      {/* Enigma-style Frosted Orb Preloader */}
      {showLoader && (
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            background: "#F5F4F8",
            display: "grid",
            placeItems: "center",
            opacity: loaderPct >= 100 ? 0 : 1,
            transition: "opacity 260ms ease",
          }}
        >
          <div style={{ display: "grid", justifyItems: "center", gap: 22 }}>
            <div
              style={{
                width: "min(240px, 58vw)",
                height: "min(240px, 58vw)",
                borderRadius: "50%",
                background: "radial-gradient(circle at 35% 30%, #FFFFFF 0%, #EBE9F2 68%, #DFDCEB 100%)",
                boxShadow: "0 24px 60px rgba(15, 14, 23, 0.08), inset 0 2px 12px rgba(255,255,255,0.9)",
                display: "grid",
                placeItems: "center",
                transform: `scale(${0.92 + (loaderPct / 100) * 0.08})`,
                transition: "transform 120ms ease-out",
              }}
            >
              <span style={{ fontSize: "1.9rem", fontWeight: 700, letterSpacing: "0.22em", color: "#0F0E17" }}>
                VIRA
              </span>
            </div>
            <span style={{ fontSize: "0.86rem", fontWeight: 700, color: "#52525B", fontVariantNumeric: "tabular-nums" }}>
              {loaderPct}%
            </span>
          </div>
        </div>
      )}
    </>
  );
}
