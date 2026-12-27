"use client";

import { useState, useRef } from "react";
import { VIRA_THEMES } from "@vira/core";
import { MobileTopHeader, ViraNavbar, SculptedBottomNav, ViraButton, ThemeToggle } from "@vira/ui";
import { createClient } from "../../lib/supabase/client";

export default function SettingsClient({ user, aal, hasFounderGrant, initialConfig }) {
  const [theme, setTheme] = useState(initialConfig?.active_theme || "white");
  const [status, setStatus] = useState("");
  const supabaseRef = useRef(null);

  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  const toggleTheme = () => setTheme((prev) => (prev === "white" ? "black" : "white"));

  async function handleSignOut() {
    if (!supabaseRef.current) supabaseRef.current = createClient();
    await supabaseRef.current.auth.signOut();
    window.location.href = "/login";
  }

  return (
    <div className="vira-page-pad" style={{ minHeight: "100vh", background: t.bg, color: t.text, transition: "background 200ms ease, color 200ms ease" }}>
      <MobileTopHeader ownerName="Settings & Profile" current="settings" theme={theme} onToggleTheme={toggleTheme} />
      <ViraNavbar
        variant={initialConfig?.active_navbar || "nav-liquid-mercury-foil"}
        current="settings"
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main style={{ maxWidth: 960, margin: "0 auto", padding: "1.75rem 1.25rem", display: "grid", gap: "1.5rem" }}>
        <section style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 24, padding: "1.5rem" }}>
          <p style={{ color: "#A88444", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.14em", margin: 0 }}>
            VIRA · ACCOUNT &amp; SETTINGS
          </p>
          <h1 style={{ margin: "0.25rem 0 0", fontSize: "1.75rem" }}>Profile &amp; Preferences</h1>
        </section>

        {/* Profile Card (Never auto-signs out) */}
        <section style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 20, padding: "1.5rem", display: "grid", gap: 14 }}>
          <h2 style={{ margin: 0, fontSize: "1.15rem" }}>Account Profile</h2>
          {user ? (
            <div style={{ display: "grid", gap: 10, fontSize: "0.92rem" }}>
              <div><strong style={{ color: t.muted }}>Email:</strong> {user.email}</div>
              <div><strong style={{ color: t.muted }}>User ID:</strong> <code>{user.id}</code></div>
              <div>
                <strong style={{ color: t.muted }}>MFA Assurance:</strong>{" "}
                <span style={{ color: "#A88444", fontWeight: 700 }}>{aal}</span>
              </div>
              <div>
                <strong style={{ color: t.muted }}>Role:</strong>{" "}
                {hasFounderGrant ? "Founder (Global Administrator)" : "Standard Member"}
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 8 }}>
                <ViraButton variant="btn-editorial-outline" theme={theme} href="/login">
                  Manage MFA / Session
                </ViraButton>
                <ViraButton variant="btn-pill-elevated" theme={theme} onClick={handleSignOut}>
                  Sign Out
                </ViraButton>
              </div>
            </div>
          ) : (
            <div>
              <p style={{ color: t.muted, margin: "0 0 12px" }}>You are browsing as a visitor. Sign in to view your profile or open ERP.</p>
              <ViraButton variant="btn-magnetic-primary" theme={theme} href="/login">
                Sign In →
              </ViraButton>
            </div>
          )}
        </section>

        {/* Appearance Card */}
        <section style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 20, padding: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "1.1rem" }}>Appearance (White / Black)</h2>
            <p style={{ margin: "0.25rem 0 0", fontSize: "0.85rem", color: t.muted }}>
              Default main background is White; switch to Black anytime.
            </p>
          </div>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </section>

        {status && <p style={{ color: "#A88444" }}>{status}</p>}
      </main>

      <SculptedBottomNav items={["Home", "Work", "ERP", "Settings"]} activeItem="Settings" onOrbClick={toggleTheme} theme={theme} />
    </div>
  );
}
