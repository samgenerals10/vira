"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { VIRA_THEMES } from "@vira/core";
import { VIRA_PORTFOLIO_EFFECTS } from "@vira/animation";
import {
  MobileTopHeader,
  ViraNavbar,
  SculptedBottomNav,
  CataloguePreviewCard,
  ViraButton,
  ViraMark,
  ThemeToggle,
} from "@vira/ui";
import { createClient } from "../../lib/supabase/client";

const LIFECYCLE_STATES = [
  "Hidden",
  "InterestTesting",
  "InternalTesting",
  "Beta",
  "Active",
  "Paused",
  "Retired",
];

const GOOGLE_FONTS_10 = [
  { name: "Inter", category: "Sans", icon: "Aa" },
  { name: "Plus Jakarta Sans", category: "Product", icon: "◈" },
  { name: "Space Grotesk", category: "Tech", icon: "◰" },
  { name: "Outfit", category: "Modern", icon: "◎" },
  { name: "DM Sans", category: "Minimal", icon: "▤" },
  { name: "Playfair Display", category: "Serif", icon: "❦" },
  { name: "Cormorant Garamond", category: "Editorial", icon: "✦" },
  { name: "Fraunces", category: "Display", icon: "❖" },
  { name: "JetBrains Mono", category: "Mono", icon: "</>" },
  { name: "Syne", category: "Studio", icon: "▲" },
];

const ICON_PACKS = [
  { id: "lucide-crisp", label: "Lucide Crisp (1.5px)", glyph: "○ ◇ □ △" },
  { id: "geometric-minimal", label: "Geometric Minimal", glyph: "● ◆ ■ ▲" },
  { id: "editorial-outline", label: "Editorial Fine Line", glyph: "◌ ◎ ▤ ✦" },
  { id: "duotone-soft", label: "Soft Duotone", glyph: "◐ ◈ ◩ ❖" },
  { id: "mono-glyphs", label: "Monospace Glyphs", glyph: "[+] [→] [✓] [★]" },
];

export default function SystemConsole({
  founderEmail,
  founderId,
  aal,
  initialFeatures,
  initialTenants,
  initialCatalogue,
  initialAudits,
  initialInquiries = [],
  initialCredentials = [],
  initialDeals = [],
  initialConfig,
}) {
  const router = useRouter();
  const supabaseRef = useRef(null);
  const [theme, setTheme] = useState(initialConfig?.active_theme || "white");
  const [activeConfig, setActiveConfig] = useState(initialConfig || {});
  const [tab, setTab] = useState("catalogue");
  const [familyFilter, setFamilyFilter] = useState("all");
  const [features, setFeatures] = useState(initialFeatures);
  const [catalogue, setCatalogue] = useState(initialCatalogue);
  const [credentials, setCredentials] = useState(initialCredentials);
  const [deals, setDeals] = useState(initialDeals);

  async function promoteInquiryToDeal(inq) {
    setMsg(`Creating CRM deal for ${inq.sender_name}...`);
    const res = await fetch("/api/crm/deals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        inquiry_id: inq.id,
        client_name: inq.sender_name,
        client_email: inq.sender_email,
        scope: inq.scope,
        value_usd: 2500,
        notes: inq.message,
      }),
    });
    const data = await res.json();
    if (!res.ok) return setMsg(`Error: ${data.error}`);
    setDeals((prev) => [data.deal, ...prev]);
    setTab("crm");
    setMsg(`CRM Deal created for ${inq.sender_name}!`);
  }

  async function updateDealStage(id, stage) {
    const res = await fetch("/api/crm/deals", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, stage }),
    });
    const data = await res.json();
    if (!res.ok) return setMsg(`Error: ${data.error}`);
    setDeals((prev) => prev.map((d) => (d.id === id ? data.deal : d)));
    setMsg(`Deal moved to ${stage}.`);
  }
  const [audits, setAudits] = useState(initialAudits);

  async function updateCredentialStatus(id, status) {
    setMsg(`Updating credential to ${status}...`);
    const res = await fetch("/api/credentials", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    const data = await res.json();
    if (!res.ok) return setMsg(`Error: ${data.error}`);
    setCredentials((prev) => prev.map((c) => (c.id === id ? data.credential : c)));
    setMsg(`Credential marked ${status}.`);
  }
  const [reason, setReason] = useState("Founder system update");
  const [msg, setMsg] = useState("");
  const [busyKey, setBusyKey] = useState(null);
  const [healthResult, setHealthResult] = useState(null);

  // Section 05 + Founder Customisation Settings State
  const [settings, setSettings] = useState({
    displayName: "Samuel Adjetey Mensah",
    headline: "Engineer · Educator · Innovator",
    accentColor: "#C5A46D",
    backgroundColor: theme === "white" ? "#FFFFFF" : "#0A0A0A",
    notificationSound: "Champagne Chime",
    soundVolume: 70,
    fontPairing: "Editorial Serif + Sans",
    googleFont: "Inter",
    iconPack: "lucide-crisp",
    layoutDensity: "Comfortable",
    cornerStyle: "Sculpted (24px)",
    customDomain: "samuelmensah.com",
    canonicalRedirect: true,
    sessionTimeout: "1 hour",
    requireMfaExport: true,
    retentionWindow: "7 years (Compliance)",
    language: "English",
    timezone: "Africa/Accra (GMT+0)",
    availability: "Open for Principal Advisory & Projects",
    portfolioVisibility: "Public",
    searchIndexing: true,
    passwordProtectedCases: false,
    motionIntensity: "Full (5s Loop)",
    emailAlerts: true,
    enquiryAlerts: true,
    marketingOptIn: false,
    aiMode: "Portfolio Assistant Only",
    aiTone: "Executive & Concise",
    recruitmentOptIn: false,
    ...(initialConfig?.settings || {}),
  });
  const [activeEffect, setActiveEffect] = useState(initialConfig?.active_effect || "effect-none");

  async function saveAllSettings() {
    setMsg("Saving System Settings & active effect...");
    try {
      const res = await fetch("/api/erp/active-design", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          active_theme: theme,
          active_effect: activeEffect,
          settings,
        }),
      });
      const data = await res.json();
      if (!res.ok) return setMsg(`Error: ${data.error}`);
      setActiveConfig(data.config);
      setMsg("System Settings & Portfolio Effect saved to Supabase!");
      router.refresh();
    } catch (err) {
      setMsg(`Network error: ${err.message}`);
    }
  }

  function playTestSound() {
    if (settings.notificationSound === "Silent" || typeof window === "undefined") return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(settings.notificationSound === "Champagne Chime" ? 880 : 520, ctx.currentTime);
      gain.gain.setValueAtTime((settings.soundVolume / 100) * 0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.36);
      setMsg(`Played "${settings.notificationSound}" at ${settings.soundVolume}% volume.`);
    } catch {
      setMsg("Audio preview unavailable in this browser.");
    }
  }

  function handleExportJson() {
    const blob = new Blob([JSON.stringify({ founderEmail, settings, activeConfig }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "vira-system-snapshot.json";
    a.click();
    URL.revokeObjectURL(url);
    setMsg("Exported vira-system-snapshot.json.");
  }

  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;

  async function toggleTheme() {
    const next = theme === "white" ? "black" : "white";
    setTheme(next);
    setMsg(`Switching theme to ${next}...`);
    const res = await fetch("/api/erp/active-design", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active_theme: next }),
    });
    if (res.ok) {
      const data = await res.json();
      setActiveConfig(data.config);
      setMsg(`Theme updated to ${next} across the entire application.`);
      router.refresh();
    }
  }

  async function handleApplyDesign(item) {
    const field =
      item.family === "navbar"
        ? "active_navbar"
        : item.family === "loader"
          ? "active_loader"
          : item.family === "button"
            ? "active_button"
            : null;
    if (!field) return;

    setBusyKey(item.component_key);
    setMsg(`Applying ${item.component_key} across live app...`);
    try {
      const res = await fetch("/api/erp/active-design", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: item.component_key }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMsg(`Error: ${data.error || "Failed to apply design"}`);
        return;
      }
      setActiveConfig(data.config);
      setMsg(`Applied ${item.component_key} — live across Portfolio, Studio & System.`);
      router.refresh();
    } catch (err) {
      setMsg(`Network error: ${err.message}`);
    } finally {
      setBusyKey(null);
    }
  }

  async function handleFeatureChange(key, nextState) {
    setBusyKey(key);
    setMsg(`Updating ${key} → ${nextState}...`);
    try {
      const res = await fetch("/api/erp/features", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, lifecycle_state: nextState, reason }),
      });
      const data = await res.json();
      if (!res.ok) return setMsg(`Error: ${data.error}`);
      setFeatures((prev) => prev.map((f) => (f.key === key ? data.feature : f)));
      setAudits((prev) => [
        {
          id: crypto.randomUUID(),
          action: "FeatureStateChanged",
          resource_id: key,
          reason,
          after_state: { lifecycle_state: nextState },
          created_at: new Date().toISOString(),
        },
        ...prev,
      ]);
      setMsg(`Updated ${key} to ${nextState}.`);
      router.refresh();
    } finally {
      setBusyKey(null);
    }
  }

  async function handleToggleCatalogue(item) {
    const nextStatus = item.status === "Active" ? "Paused" : "Active";
    setBusyKey(item.component_key);
    setMsg(`Setting ${item.component_key} → ${nextStatus}...`);
    try {
      const res = await fetch("/api/erp/catalogue", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ component_key: item.component_key, status: nextStatus }),
      });
      const data = await res.json();
      if (!res.ok) return setMsg(`Error: ${data.error}`);
      setCatalogue((prev) => prev.map((c) => (c.component_key === item.component_key ? data.component : c)));
      setMsg(`${item.component_key} is now ${nextStatus}.`);
      router.refresh();
    } catch (err) {
      setMsg(`Network error: ${err.message}`);
    } finally {
      setBusyKey(null);
    }
  }

  async function runTestBench() {
    setMsg("Running live Deployment Test Bench checks...");
    const res = await fetch("/api/erp/health");
    const data = await res.json();
    setHealthResult(data);
    setMsg(res.ok ? "All System Deployment Test Bench checks passed." : `Check failed: ${data.error}`);
  }

  async function handleSignOut() {
    if (!supabaseRef.current) supabaseRef.current = createClient();
    await supabaseRef.current.auth.signOut();
    window.location.href = "/login";
  }

  const sidebarItems = [
    { id: "catalogue", label: "Design Catalogue" },
    { id: "credentials", label: `Trust Ledger (${credentials.length})` },
    { id: "inquiries", label: `Inquiries (${initialInquiries.length})` },
    { id: "crm", label: `CRM Pipeline (${deals.length})` },
    { id: "features", label: "Feature Lifecycle" },
    { id: "tenants", label: "Users & Tenants" },
    { id: "audits", label: "Audit Log" },
    { id: "bench", label: "Test Bench" },
    { id: "settings", label: "Settings (All Controls)" },
    { id: "account", label: "Account Profile" },
  ];

  const filteredCatalogue =
    familyFilter === "all" ? catalogue : catalogue.filter((c) => c.family === familyFilter);

  const settingCard = {
    background: t.surface,
    border: `1px solid ${t.border}`,
    borderRadius: 18,
    padding: "1.25rem",
    display: "grid",
    gap: 10,
  };
  const inputStyle = {
    width: "100%",
    padding: "8px 10px",
    borderRadius: 8,
    background: t.bg,
    color: t.text,
    border: `1px solid ${t.border}`,
    boxSizing: "border-box",
    marginTop: 4,
  };

  return (
    <div className="vira-page-pad" style={{ minHeight: "100vh", background: t.bg, color: t.text, transition: "background 200ms ease, color 200ms ease" }}>
      <MobileTopHeader ownerName="VIRA System" current="system" theme={theme} onToggleTheme={toggleTheme} />
      <ViraNavbar
        variant={activeConfig?.active_navbar || "nav-liquid-mercury-foil"}
        current="system"
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <div style={{ width: "100%", margin: 0, padding: 0, display: "flex", gap: "1.5rem", alignItems: "stretch", minHeight: "calc(100vh - 68px)", boxSizing: "border-box" }}>
        {/* Full-Height Edge-to-Edge System Sidebar (Subframe & Nano Banana Monochrome) */}
        <aside
          className="vira-desktop-only"
          style={{
            width: 244,
            flexShrink: 0,
            background: t.surface,
            borderRight: `1px solid ${t.border}`,
            borderRadius: 0,
            padding: "1.5rem 1rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ padding: "0 10px 14px", borderBottom: `1px solid ${t.border}`, marginBottom: 14 }}>
              <div style={{ fontWeight: 700, fontSize: "0.78rem", color: t.muted, letterSpacing: "0.06em" }}>VIRA SYSTEM</div>
              <div style={{ fontSize: "0.74rem", color: "#10B981", fontWeight: 700, marginTop: 4 }}>● LIVE NODE ({aal})</div>
            </div>

            <div style={{ display: "grid", gap: 6 }}>
              {sidebarItems.map((item) => {
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={active ? "vira-knob-btn" : "vira-hover-item"}
                    style={{
                      textAlign: "left",
                      padding: "10px 14px",
                      borderRadius: 10,
                      border: "none",
                      background: active ? t.goldFoil : "transparent",
                      color: active ? t.goldText : t.text,
                      fontWeight: active ? 700 : 500,
                      fontSize: "0.86rem",
                      cursor: "pointer",
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <a
            href="/studio"
            className="vira-hover-item"
            style={{
              textAlign: "center",
              padding: "10px 14px",
              borderRadius: 999,
              border: `1px solid ${t.border}`,
              background: t.bg,
              color: t.text,
              fontWeight: 600,
              fontSize: "0.85rem",
              textDecoration: "none",
              marginTop: 18,
            }}
          >
            Open Studio →
          </a>
        </aside>

        {/* Main System Content — flush to right edge */}
        <div style={{ flex: 1, minWidth: 0, display: "grid", gap: "1.25rem", padding: "1.5rem 24px 2rem 0", alignContent: "start" }}>
          <div className="vira-mobile-only" style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 4 }}>
            {sidebarItems.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  style={{
                    padding: "8px 14px",
                    borderRadius: 999,
                    border: `1px solid ${active ? "transparent" : t.border}`,
                    background: active ? t.goldFoil : t.surface,
                    color: active ? t.goldText : t.text,
                    fontWeight: 700,
                    fontSize: "0.8rem",
                    whiteSpace: "nowrap",
                    cursor: "pointer",
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {msg && (
            <div style={{ padding: "12px 16px", borderRadius: 14, background: t.surface, border: `1.5px solid ${t.gold}`, color: t.text, fontSize: "0.9rem", fontWeight: 600 }}>
              {msg}
            </div>
          )}

          {/* VISUAL DESIGN CATALOGUE */}
          {tab === "catalogue" && (
            <section style={{ display: "grid", gap: "1.25rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                <div>
                  <h1 style={{ margin: 0, fontSize: "1.65rem", fontWeight: 700 }}>Design Catalogue</h1>
                </div>
                <div style={{ display: "inline-flex", gap: 8, flexWrap: "wrap" }}>
                  {["all", "navbar", "loader", "button", "section"].map((fam) => {
                    const act = familyFilter === fam;
                    return (
                      <button
                        key={fam}
                        type="button"
                        onClick={() => setFamilyFilter(fam)}
                        className={act ? "vira-knob-btn" : "vira-hover-item"}
                        style={{
                          padding: "7px 16px",
                          borderRadius: 999,
                          border: act ? "none" : `1px solid ${t.border}`,
                          background: act ? t.goldFoil : t.bg,
                          color: act ? t.goldText : t.text,
                          fontWeight: 700,
                          fontSize: "0.8rem",
                          textTransform: "capitalize",
                          cursor: "pointer",
                        }}
                      >
                        {fam}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Buttercream Live Status Summary Strip (Nano Banana Design) */}
              <div
                style={{
                  background: t.mode === "black" ? "#1E1D15" : "#FAF9D7",
                  border: `1px solid ${t.mode === "black" ? "#333122" : "#ECE8BE"}`,
                  borderRadius: 18,
                  padding: "1rem 1.35rem",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                  gap: 16,
                }}
              >
                <div>
                  <div style={{ fontSize: "0.72rem", color: t.muted, marginBottom: 4 }}>Active Navbar</div>
                  <div style={{ fontWeight: 700, fontSize: "0.94rem", color: t.text }}>{activeConfig?.active_navbar || "nav-liquid-mercury-foil"}</div>
                </div>
                <div>
                  <div style={{ fontSize: "0.72rem", color: t.muted, marginBottom: 4 }}>Active Button</div>
                  <div style={{ fontWeight: 700, fontSize: "0.94rem", color: t.text }}>{activeConfig?.active_button || "btn-magnetic-primary"}</div>
                </div>
                <div>
                  <div style={{ fontSize: "0.72rem", color: t.muted, marginBottom: 4 }}>System Health</div>
                  <div style={{ fontWeight: 800, fontSize: "0.96rem", color: t.text }}>
                    100% <span style={{ color: "#10B981" }}>●</span>
                  </div>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 18 }}>
                {filteredCatalogue.map((item) => {
                  const isApplied =
                    activeConfig?.active_navbar === item.component_key ||
                    activeConfig?.active_loader === item.component_key ||
                    activeConfig?.active_button === item.component_key;
                  return (
                    <CataloguePreviewCard
                      key={item.id || item.component_key}
                      item={item}
                      theme={theme}
                      isApplied={isApplied}
                      isBusy={busyKey === item.component_key}
                      onApply={handleApplyDesign}
                      onToggleStatus={handleToggleCatalogue}
                    />
                  );
                })}
              </div>
            </section>
          )}

          {/* FEATURE LIFECYCLE */}
          {tab === "features" && (
            <section style={{ display: "grid", gap: "1rem" }}>
              <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 16, padding: "1rem 1.25rem", display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                <span style={{ fontSize: "0.85rem", color: t.muted }}>Audit Reason:</span>
                <input
                  type="text"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  style={{ flex: 1, minWidth: 220, padding: "8px 12px", background: t.bg, color: t.text, border: `1px solid ${t.border}`, borderRadius: 10 }}
                />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
                {features.map((f) => (
                  <div key={f.key} style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 18, padding: "1.1rem 1.25rem", display: "grid", gap: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <strong style={{ fontSize: "0.98rem" }}>{f.key}</strong>
                      <span style={{ fontSize: "0.75rem", color: t.muted }}>v{f.version}</span>
                    </div>
                    <select
                      value={f.lifecycle_state}
                      disabled={busyKey === f.key}
                      onChange={(e) => handleFeatureChange(f.key, e.target.value)}
                      style={{ background: t.bg, color: "#A88444", border: `1px solid ${t.border}`, padding: "8px 10px", borderRadius: 10, fontWeight: 700 }}
                    >
                      {LIFECYCLE_STATES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* USERS & TENANTS */}
          {tab === "tenants" && (
            <section style={{ background: t.surface, padding: "1.5rem", borderRadius: 20, border: `1px solid ${t.border}` }}>
              <h2 style={{ marginTop: 0, fontSize: "1.15rem" }}>Workspaces &amp; Tenants ({initialTenants.length})</h2>
              {initialTenants.length === 0 ? (
                <p style={{ color: t.muted }}>No tenant workspaces created yet.</p>
              ) : (
                <div style={{ display: "grid", gap: 10 }}>
                  {initialTenants.map((tn) => (
                    <div key={tn.id} style={{ padding: 12, borderRadius: 12, background: t.bg, border: `1px solid ${t.border}` }}>
                      <strong>{tn.name}</strong> ({tn.slug}) — {tn.kind}
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* AUDIT LOG */}
          {tab === "audits" && (
            <section style={{ background: t.surface, padding: "1.5rem", borderRadius: 20, border: `1px solid ${t.border}`, display: "grid", gap: 10 }}>
              <h2 style={{ margin: 0, fontSize: "1.15rem" }}>Audit Log</h2>
              {audits.length === 0 ? (
                <p style={{ color: t.muted }}>No audit events recorded yet.</p>
              ) : (
                audits.map((a) => (
                  <div key={a.id} style={{ padding: "10px 14px", borderRadius: 12, background: t.bg, border: `1px solid ${t.border}`, fontSize: "0.85rem" }}>
                    <strong style={{ color: "#A88444" }}>{a.action}</strong> · {a.resource_id} · <span style={{ color: t.muted }}>{a.reason}</span>
                  </div>
                ))
              )}
            </section>
          )}

          {/* DEPLOYMENT TEST BENCH */}
          {tab === "bench" && (
            <section style={{ background: t.surface, padding: "1.5rem", borderRadius: 20, border: `1px solid ${t.border}`, display: "grid", gap: 14 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: "1.15rem" }}>Deployment Test Bench</h2>
                <p style={{ margin: "0.35rem 0 0", color: t.muted, fontSize: "0.9rem" }}>
                  Verify live Supabase connectivity, Owner MFA (aal2) gate, and component catalogue counts.
                </p>
              </div>
              <div>
                <ViraButton variant="btn-magnetic-primary" theme={theme} onClick={runTestBench}>
                  Run Live Health &amp; Gate Check
                </ViraButton>
              </div>
              {healthResult && (
                <pre style={{ margin: 0, padding: 14, background: t.bg, border: `1px solid ${t.border}`, borderRadius: 12, overflowX: "auto", fontSize: "0.85rem", color: t.text }}>
                  {JSON.stringify(healthResult, null, 2)}
                </pre>
              )}
            </section>
          )}

          {/* FULL SECTION 05 SETTINGS INSIDE SYSTEM */}
          {tab === "settings" && (
            <section style={{ display: "grid", gap: "1.25rem" }}>
              <div>
                <h1 style={{ margin: 0, fontSize: "1.5rem" }}>System Settings &amp; Controls</h1>
                <p style={{ margin: "0.25rem 0 0", fontSize: "0.86rem", color: t.muted }}>
                  All 10 control groups from Section 05 of your VIRA Plan.
                </p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
                {/* 1. Account & Appearance */}
                <div style={settingCard}>
                  <strong style={{ color: "#A88444", fontSize: "0.8rem" }}>01 · ACCOUNT &amp; APPEARANCE</strong>
                  <label style={{ fontSize: "0.82rem" }}>
                    Display Name
                    <input value={settings.displayName} onChange={(e) => setSettings({ ...settings, displayName: e.target.value })} style={inputStyle} />
                  </label>
                  <label style={{ fontSize: "0.82rem" }}>
                    Headline
                    <input value={settings.headline} onChange={(e) => setSettings({ ...settings, headline: e.target.value })} style={inputStyle} />
                  </label>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
                    <span style={{ fontSize: "0.82rem" }}>Theme Mode</span>
                    <ThemeToggle theme={theme} onToggle={toggleTheme} />
                  </div>
                </div>

                {/* 2. Locale & Availability */}
                <div style={settingCard}>
                  <strong style={{ color: "#A88444", fontSize: "0.8rem" }}>02 · LOCALE &amp; AVAILABILITY</strong>
                  <label style={{ fontSize: "0.82rem" }}>
                    Language
                    <select value={settings.language} onChange={(e) => setSettings({ ...settings, language: e.target.value })} style={inputStyle}>
                      <option>English</option>
                      <option>French</option>
                    </select>
                  </label>
                  <label style={{ fontSize: "0.82rem" }}>
                    Time Zone
                    <input value={settings.timezone} onChange={(e) => setSettings({ ...settings, timezone: e.target.value })} style={inputStyle} />
                  </label>
                  <label style={{ fontSize: "0.82rem" }}>
                    Availability Status
                    <input value={settings.availability} onChange={(e) => setSettings({ ...settings, availability: e.target.value })} style={inputStyle} />
                  </label>
                </div>

                {/* 3. Privacy & Portfolio */}
                <div style={settingCard}>
                  <strong style={{ color: "#A88444", fontSize: "0.8rem" }}>03 · PRIVACY &amp; PORTFOLIO</strong>
                  <label style={{ fontSize: "0.82rem" }}>
                    Default Site Audience
                    <select value={settings.portfolioVisibility} onChange={(e) => setSettings({ ...settings, portfolioVisibility: e.target.value })} style={inputStyle}>
                      <option>Public</option>
                      <option>Private Draft</option>
                      <option>Password Protected</option>
                    </select>
                  </label>
                  <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: "0.84rem" }}>
                    <input type="checkbox" checked={settings.searchIndexing} onChange={(e) => setSettings({ ...settings, searchIndexing: e.target.checked })} />
                    Allow search engine indexing
                  </label>
                  <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: "0.84rem" }}>
                    <input type="checkbox" checked={settings.passwordProtectedCases} onChange={(e) => setSettings({ ...settings, passwordProtectedCases: e.target.checked })} />
                    Require password on private case studies
                  </label>
                </div>

                {/* 4. Motion & Accessibility */}
                <div style={settingCard}>
                  <strong style={{ color: "#A88444", fontSize: "0.8rem" }}>04 · MOTION &amp; ACCESSIBILITY</strong>
                  <label style={{ fontSize: "0.82rem" }}>
                    Motion Intensity
                    <select value={settings.motionIntensity} onChange={(e) => setSettings({ ...settings, motionIntensity: e.target.value })} style={inputStyle}>
                      <option>Full (5s Reveal)</option>
                      <option>Reduced</option>
                      <option>Static (Zero Motion)</option>
                    </select>
                  </label>
                  <p style={{ margin: 0, fontSize: "0.8rem", color: t.muted }}>
                    WCAG 2.2 AA &amp; prefers-reduced-motion respected automatically.
                  </p>
                </div>

                {/* 5. Security & MFA */}
                <div style={settingCard}>
                  <strong style={{ color: "#A88444", fontSize: "0.8rem" }}>05 · SECURITY &amp; MFA</strong>
                  <div style={{ fontSize: "0.84rem" }}>Assurance Level: <strong>{aal}</strong></div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <ViraButton variant="btn-editorial-outline" theme={theme} href="/login">Manage MFA / Sessions</ViraButton>
                    <ViraButton variant="btn-pill-elevated" theme={theme} onClick={handleSignOut}>Sign Out</ViraButton>
                  </div>
                </div>

                {/* 6. Notifications */}
                <div style={settingCard}>
                  <strong style={{ color: "#A88444", fontSize: "0.8rem" }}>06 · NOTIFICATIONS</strong>
                  <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: "0.84rem" }}>
                    <input type="checkbox" checked={settings.emailAlerts} onChange={(e) => setSettings({ ...settings, emailAlerts: e.target.checked })} />
                    Transactional &amp; Security Alerts
                  </label>
                  <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: "0.84rem" }}>
                    <input type="checkbox" checked={settings.enquiryAlerts} onChange={(e) => setSettings({ ...settings, enquiryAlerts: e.target.checked })} />
                    Hire Me &amp; Client Enquiry Alerts
                  </label>
                  <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: "0.84rem" }}>
                    <input type="checkbox" checked={settings.marketingOptIn} onChange={(e) => setSettings({ ...settings, marketingOptIn: e.target.checked })} />
                    Product &amp; Release Updates
                  </label>
                </div>

                {/* 7. AI & Career */}
                <div style={settingCard}>
                  <strong style={{ color: "#A88444", fontSize: "0.8rem" }}>07 · AI &amp; CAREER PREFERENCES</strong>
                  <label style={{ fontSize: "0.82rem" }}>
                    Assistant Mode (Phase 5)
                    <select value={settings.aiMode} onChange={(e) => setSettings({ ...settings, aiMode: e.target.value })} style={inputStyle}>
                      <option>Portfolio Assistant Only</option>
                      <option>Assisted Application</option>
                      <option>Proactive Career Agent</option>
                    </select>
                  </label>
                  <label style={{ fontSize: "0.82rem" }}>
                    Tone
                    <input value={settings.aiTone} onChange={(e) => setSettings({ ...settings, aiTone: e.target.value })} style={inputStyle} />
                  </label>
                </div>

                {/* 8. Recruitment & Integrations */}
                <div style={settingCard}>
                  <strong style={{ color: "#A88444", fontSize: "0.8rem" }}>08 · RECRUITMENT &amp; INTEGRATIONS</strong>
                  <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: "0.84rem" }}>
                    <input type="checkbox" checked={settings.recruitmentOptIn} onChange={(e) => setSettings({ ...settings, recruitmentOptIn: e.target.checked })} />
                    Opt-in to Talent Directory (Phase 6)
                  </label>
                  <div style={{ fontSize: "0.8rem", color: t.muted }}>
                    Connected: GitHub (`samgenerals10`) · Supabase (`vira-prod`) · Vercel (`vira`)
                  </div>
                </div>

                {/* 9. Accent & Background Colours */}
                <div style={settingCard}>
                  <strong style={{ color: "#A88444", fontSize: "0.8rem" }}>09 · ACCENT &amp; BACKGROUND COLOURS</strong>
                  <label style={{ fontSize: "0.82rem" }}>
                    Accent Colour ({settings.accentColor})
                    <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 6 }}>
                      <input type="color" value={settings.accentColor} onChange={(e) => setSettings({ ...settings, accentColor: e.target.value })} />
                      {["#C5A46D", "#A8A8A8", "#B87333", "#171717"].map((c) => (
                        <button key={c} type="button" onClick={() => setSettings({ ...settings, accentColor: c })} style={{ width: 24, height: 24, borderRadius: "50%", background: c, border: "1px solid #888", cursor: "pointer" }} aria-label={`Accent ${c}`} />
                      ))}
                    </div>
                  </label>
                  <label style={{ fontSize: "0.82rem" }}>
                    Background Colour ({settings.backgroundColor})
                    <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 6 }}>
                      <input type="color" value={settings.backgroundColor} onChange={(e) => setSettings({ ...settings, backgroundColor: e.target.value })} />
                      {["#FFFFFF", "#F5F3EF", "#0A0A0A", "#141414"].map((c) => (
                        <button key={c} type="button" onClick={() => setSettings({ ...settings, backgroundColor: c })} style={{ width: 24, height: 24, borderRadius: "50%", background: c, border: "1px solid #888", cursor: "pointer" }} aria-label={`Background ${c}`} />
                      ))}
                    </div>
                  </label>
                </div>

                {/* 10. Notification Sounds */}
                <div style={settingCard}>
                  <strong style={{ color: "#A88444", fontSize: "0.8rem" }}>10 · NOTIFICATION SOUNDS</strong>
                  <label style={{ fontSize: "0.82rem" }}>
                    Sound Profile
                    <select value={settings.notificationSound} onChange={(e) => setSettings({ ...settings, notificationSound: e.target.value })} style={inputStyle}>
                      <option>Champagne Chime</option>
                      <option>Subtle Pulse</option>
                      <option>Silent</option>
                    </select>
                  </label>
                  <label style={{ fontSize: "0.82rem" }}>
                    Volume ({settings.soundVolume}%)
                    <input type="range" min="0" max="100" value={settings.soundVolume} onChange={(e) => setSettings({ ...settings, soundVolume: Number(e.target.value) })} style={{ width: "100%", marginTop: 6 }} />
                  </label>
                  <ViraButton variant="btn-editorial-outline" theme={theme} onClick={playTestSound}>
                    Test Notification Sound
                  </ViraButton>
                </div>

                {/* 11. Typography, 10 Google Fonts & Icons */}
                <div style={{ ...settingCard, gridColumn: "1 / -1" }}>
                  <strong style={{ color: "#111111", fontSize: "0.82rem" }}>11 · GOOGLE FONTS (10) &amp; ICON PACKS</strong>
                  <div style={{ fontSize: "0.8rem", color: t.muted }}>
                    Active Google Font: <strong style={{ color: t.text }}>{settings.googleFont || "Inter"}</strong>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(175px, 1fr))", gap: 8 }}>
                    {GOOGLE_FONTS_10.map((gf) => {
                      const active = (settings.googleFont || "Inter") === gf.name;
                      return (
                        <button
                          key={gf.name}
                          type="button"
                          onClick={() => {
                            setSettings({ ...settings, googleFont: gf.name, fontPairing: gf.name });
                            if (typeof document !== "undefined") {
                              document.body.style.fontFamily = `'${gf.name}', system-ui, sans-serif`;
                            }
                          }}
                          className={active ? "vira-knob-btn" : "vira-hover-item"}
                          style={{
                            textAlign: "left",
                            padding: "10px 12px",
                            borderRadius: 12,
                            border: active ? "none" : `1px solid ${t.border}`,
                            background: active ? t.goldFoil : t.bg,
                            color: active ? t.goldText : t.text,
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                          }}
                        >
                          <span style={{ width: 28, height: 28, borderRadius: 8, background: active ? "rgba(255,255,255,0.16)" : t.surface, display: "grid", placeItems: "center", fontSize: "0.78rem", fontWeight: 700, flexShrink: 0 }}>
                            {gf.icon}
                          </span>
                          <span style={{ minWidth: 0 }}>
                            <div style={{ fontFamily: `'${gf.name}', sans-serif`, fontWeight: 700, fontSize: "0.86rem", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                              {gf.name}
                            </div>
                            <div style={{ fontSize: "0.68rem", opacity: 0.75 }}>{gf.category}</div>
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12, marginTop: 6 }}>
                    <label style={{ fontSize: "0.82rem" }}>
                      Icon Pack
                      <select value={settings.iconPack || "lucide-crisp"} onChange={(e) => setSettings({ ...settings, iconPack: e.target.value })} style={inputStyle}>
                        {ICON_PACKS.map((ip) => (
                          <option key={ip.id} value={ip.id}>{ip.label} — {ip.glyph}</option>
                        ))}
                      </select>
                    </label>
                    <label style={{ fontSize: "0.82rem" }}>
                      Density &amp; Corner Style
                      <select value={settings.cornerStyle} onChange={(e) => setSettings({ ...settings, cornerStyle: e.target.value })} style={inputStyle}>
                        <option>Sculpted (24px)</option>
                        <option>Sharp Architectural (6px)</option>
                        <option>Pill Capsule (999px)</option>
                      </select>
                    </label>
                  </div>
                </div>

                {/* 12. Custom Domain, Security Policy & Backup Export */}
                <div style={settingCard}>
                  <strong style={{ color: "#A88444", fontSize: "0.8rem" }}>12 · DOMAIN, POLICY &amp; BACKUP EXPORT</strong>
                  <label style={{ fontSize: "0.82rem" }}>
                    Primary Flagship Domain
                    <input value={settings.customDomain} onChange={(e) => setSettings({ ...settings, customDomain: e.target.value })} style={inputStyle} />
                  </label>
                  <label style={{ fontSize: "0.82rem" }}>
                    Session Idle Timeout
                    <select value={settings.sessionTimeout} onChange={(e) => setSettings({ ...settings, sessionTimeout: e.target.value })} style={inputStyle}>
                      <option>15 minutes</option>
                      <option>1 hour</option>
                      <option>24 hours</option>
                    </select>
                  </label>
                  <label style={{ fontSize: "0.82rem" }}>
                    Portfolio Effect (10 Effects · Reduced-Motion Safe)
                    <select value={activeEffect} onChange={(e) => setActiveEffect(e.target.value)} style={inputStyle}>
                      {VIRA_PORTFOLIO_EFFECTS.map((ef) => (
                        <option key={ef.key} value={ef.key}>{ef.label}</option>
                      ))}
                    </select>
                  </label>
                  <ViraButton variant="btn-editorial-outline" theme={theme} onClick={handleExportJson}>
                    Export System Snapshot (JSON)
                  </ViraButton>
                </div>
              </div>

              <div>
                <ViraButton
                  variant="btn-magnetic-primary"
                  theme={theme}
                  onClick={saveAllSettings}
                >
                  Save Settings
                </ViraButton>
              </div>
            </section>
          )}

          {/* TRUST & CREDENTIALS LEDGER */}
          {tab === "credentials" && (
            <section style={{ background: t.surface, padding: "1.5rem", borderRadius: 20, border: `1px solid ${t.border}`, display: "grid", gap: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                <h2 style={{ margin: 0, fontSize: "1.2rem" }}>Trust &amp; Credentials Ledger ({credentials.length})</h2>
                <a href="/verify" style={{ color: "#A88444", fontWeight: 700, fontSize: "0.85rem", textDecoration: "none" }}>Open Public /verify →</a>
              </div>
              <div style={{ display: "grid", gap: 10 }}>
                {credentials.map((c) => (
                  <article key={c.id} style={{ background: t.bg, border: `1px solid ${t.border}`, borderRadius: 14, padding: "1rem 1.2rem", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                    <div>
                      <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "#A88444" }}>{c.issuer_name} · {c.issued_year} · {c.status.toUpperCase()}</div>
                      <strong style={{ fontSize: "0.96rem" }}>{c.title}</strong>
                      <div style={{ fontSize: "0.8rem", color: t.muted }}>{c.subject_name} · <code>{c.credential_hash}</code></div>
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button type="button" onClick={() => updateCredentialStatus(c.id, "verified")} className="vira-knob-btn" style={{ padding: "6px 14px", borderRadius: 999, border: "none", fontSize: "0.78rem", fontWeight: 700, cursor: "pointer" }}>Verify</button>
                      <button type="button" onClick={() => updateCredentialStatus(c.id, "revoked")} className="vira-hover-item" style={{ padding: "6px 14px", borderRadius: 999, border: `1px solid ${t.border}`, background: t.surface, color: t.text, fontSize: "0.78rem", fontWeight: 600, cursor: "pointer" }}>Revoke</button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* CRM DEAL PIPELINE */}
          {tab === "crm" && (
            <section style={{ background: t.surface, padding: "1.5rem", borderRadius: 20, border: `1px solid ${t.border}`, display: "grid", gap: 12 }}>
              <h2 style={{ margin: 0, fontSize: "1.2rem" }}>Consultant CRM Pipeline ({deals.length})</h2>
              {deals.length === 0 ? (
                <p style={{ color: t.muted, margin: 0 }}>No CRM deals yet. Promote any Inquiry from the Inquiries tab.</p>
              ) : (
                <div style={{ display: "grid", gap: 10 }}>
                  {deals.map((d) => (
                    <article key={d.id} style={{ background: t.bg, border: `1px solid ${t.border}`, borderRadius: 14, padding: "1rem 1.2rem", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                      <div>
                        <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "#A88444" }}>{d.scope} · ${d.value_usd}</div>
                        <strong>{d.client_name}</strong> <span style={{ fontSize: "0.8rem", color: t.muted }}>({d.client_email})</span>
                      </div>
                      <select value={d.stage} onChange={(e) => updateDealStage(d.id, e.target.value)} style={{ ...inputStyle, width: "auto" }}>
                        {["lead", "proposal", "contracted", "in_progress", "invoiced", "paid"].map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* INCOMING HIRE ME / COMMISSION INQUIRIES */}
          {tab === "inquiries" && (
            <section style={{ background: t.surface, padding: "1.5rem", borderRadius: 20, border: `1px solid ${t.border}`, display: "grid", gap: 12 }}>
              <h2 style={{ margin: 0, fontSize: "1.2rem" }}>Commission &amp; Hire Me Inquiries ({initialInquiries.length})</h2>
              {initialInquiries.length === 0 ? (
                <p style={{ color: t.muted, fontSize: "0.9rem", margin: 0 }}>No inquiries received yet.</p>
              ) : (
                <div style={{ display: "grid", gap: 10 }}>
                  {initialInquiries.map((inq) => (
                    <article key={inq.id} style={{ background: t.bg, border: `1px solid ${t.border}`, borderRadius: 14, padding: "1rem 1.2rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap", marginBottom: 6 }}>
                        <strong>{inq.sender_name} · <span style={{ color: "#A88444" }}>{inq.scope}</span></strong>
                        <span style={{ fontSize: "0.78rem", color: t.muted }}>{inq.sender_email}</span>
                      </div>
                      <p style={{ margin: "0 0 8px", fontSize: "0.86rem", color: t.muted, lineHeight: 1.5 }}>{inq.message}</p>
                      <button type="button" onClick={() => promoteInquiryToDeal(inq)} className="vira-knob-btn" style={{ padding: "5px 12px", borderRadius: 999, border: "none", fontSize: "0.76rem", fontWeight: 700, cursor: "pointer" }}>
                        Promote to CRM Deal →
                      </button>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* ACCOUNT PROFILE */}
          {tab === "account" && (
            <section style={{ background: t.surface, padding: "1.5rem", borderRadius: 20, border: `1px solid ${t.border}`, display: "grid", gap: 12 }}>
              <h2 style={{ margin: 0, fontSize: "1.2rem" }}>Founder Account Profile</h2>
              <div style={{ fontSize: "0.92rem" }}><strong>Email:</strong> {founderEmail}</div>
              <div style={{ fontSize: "0.92rem" }}><strong>User ID:</strong> <code>{founderId}</code></div>
              <div style={{ fontSize: "0.92rem" }}><strong>MFA Level:</strong> <span style={{ color: "#A88444", fontWeight: 700 }}>{aal}</span></div>
              <div style={{ fontSize: "0.92rem" }}><strong>Role:</strong> Founder (Global Administrator)</div>
              <div style={{ display: "flex", gap: 10, marginTop: 8, flexWrap: "wrap" }}>
                <ViraButton variant="btn-editorial-outline" theme={theme} onClick={() => setTab("settings")}>
                  Open System Settings
                </ViraButton>
                <ViraButton variant="btn-pill-elevated" theme={theme} onClick={handleSignOut}>
                  Sign Out
                </ViraButton>
              </div>
            </section>
          )}
        </div>
      </div>

      <SculptedBottomNav
        items={["Catalogue", "Features", "Settings", "Account"]}
        activeItem={tab === "catalogue" ? "Catalogue" : tab === "features" ? "Features" : tab === "settings" ? "Settings" : "Account"}
        onSelect={(item) => setTab(item.toLowerCase())}
        onOrbClick={toggleTheme}
        theme={theme}
      />
    </div>
  );
}
