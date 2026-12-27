"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { VIRA_THEMES } from "@vira/core";
import {
  MobileTopHeader,
  ViraNavbar,
  SculptedBottomNav,
  CataloguePreviewCard,
  ViraButton,
  ViraMark,
} from "@vira/ui";

const LIFECYCLE_STATES = [
  "Hidden",
  "InterestTesting",
  "InternalTesting",
  "Beta",
  "Active",
  "Paused",
  "Retired",
];

export default function ErpConsole({
  founderEmail,
  aal,
  initialFeatures,
  initialTenants,
  initialCatalogue,
  initialAudits,
  initialConfig,
}) {
  const router = useRouter();
  const [theme, setTheme] = useState(initialConfig?.active_theme || "white");
  const [activeConfig, setActiveConfig] = useState(initialConfig || {});
  const [tab, setTab] = useState("catalogue");
  const [familyFilter, setFamilyFilter] = useState("all");
  const [features, setFeatures] = useState(initialFeatures);
  const [catalogue, setCatalogue] = useState(initialCatalogue);
  const [audits, setAudits] = useState(initialAudits);
  const [reason, setReason] = useState("Founder release update");
  const [msg, setMsg] = useState("");
  const [busyKey, setBusyKey] = useState(null);
  const [healthResult, setHealthResult] = useState(null);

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
      setMsg(`Applied ${item.component_key} — live across Portfolio, Studio & ERP.`);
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
    setMsg(res.ok ? "All Deployment Test Bench checks passed." : `Check failed: ${data.error}`);
  }

  const sidebarItems = [
    { id: "catalogue", label: "Design Catalogue" },
    { id: "features", label: "Feature Lifecycle" },
    { id: "tenants", label: "Users & Tenants" },
    { id: "audits", label: "Audit Log" },
    { id: "bench", label: "Test Bench" },
    { id: "account", label: "Account Profile" },
  ];

  const filteredCatalogue =
    familyFilter === "all" ? catalogue : catalogue.filter((c) => c.family === familyFilter);

  return (
    <div className="vira-page-pad" style={{ minHeight: "100vh", background: t.bg, color: t.text, transition: "background 200ms ease, color 200ms ease" }}>
      <MobileTopHeader ownerName="VIRA ERP" current="erp" theme={theme} onToggleTheme={toggleTheme} />
      <ViraNavbar
        variant={activeConfig?.active_navbar || "nav-liquid-mercury-foil"}
        current="erp"
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <div style={{ maxWidth: 1260, margin: "0 auto", padding: "1.5rem 1.25rem", display: "flex", gap: "1.5rem", alignItems: "flex-start" }}>
        {/* Sculpted ERP Sidebar (Desktop/Tablet) */}
        <aside
          className="vira-desktop-only"
          style={{
            width: 240,
            flexShrink: 0,
            background: t.surface,
            border: `1px solid ${t.border}`,
            borderRadius: 24,
            padding: "1.25rem 0.75rem",
            position: "sticky",
            top: 84,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 10px 14px", borderBottom: `1px solid ${t.border}`, marginBottom: 12 }}>
            <ViraMark size={22} theme={theme} />
            <div>
              <div style={{ fontWeight: 800, fontSize: "0.9rem" }}>VIRA ERP</div>
              <div style={{ fontSize: "0.7rem", color: "#A88444", fontWeight: 700 }}>{aal} MFA ✓</div>
            </div>
          </div>

          <div style={{ display: "grid", gap: 6 }}>
            {sidebarItems.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  style={{
                    textAlign: "left",
                    padding: "10px 14px",
                    borderRadius: 999,
                    border: "none",
                    background: active ? t.goldFoil : "transparent",
                    color: active ? "#0A0A0A" : t.text,
                    fontWeight: active ? 700 : 500,
                    fontSize: "0.86rem",
                    cursor: "pointer",
                  }}
                >
                  {item.label}
                </button>
              );
            })}
            <a
              href="/studio"
              style={{
                textAlign: "left",
                padding: "10px 14px",
                borderRadius: 999,
                border: `1px solid ${t.border}`,
                color: t.text,
                fontWeight: 600,
                fontSize: "0.86rem",
                textDecoration: "none",
                marginTop: 6,
              }}
            >
              Open Studio →
            </a>
          </div>
        </aside>

        {/* Main ERP Content */}
        <div style={{ flex: 1, minWidth: 0, display: "grid", gap: "1.25rem" }}>
          {/* Mobile Tab Pills */}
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
                    color: active ? "#0A0A0A" : t.text,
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
                  <h1 style={{ margin: 0, fontSize: "1.5rem" }}>Visual Design Catalogue ({filteredCatalogue.length})</h1>
                  <p style={{ margin: "0.25rem 0 0", fontSize: "0.86rem", color: t.muted }}>
                    Click <strong>Apply to App</strong> on any design to immediately update the live application.
                  </p>
                </div>
                <div style={{ display: "inline-flex", padding: 4, borderRadius: 999, background: t.surface, border: `1px solid ${t.border}`, gap: 4, flexWrap: "wrap" }}>
                  {["all", "navbar", "loader", "button", "section"].map((fam) => {
                    const act = familyFilter === fam;
                    return (
                      <button
                        key={fam}
                        type="button"
                        onClick={() => setFamilyFilter(fam)}
                        style={{
                          padding: "6px 14px",
                          borderRadius: 999,
                          border: "none",
                          background: act ? t.goldFoil : "transparent",
                          color: act ? "#0A0A0A" : t.muted,
                          fontWeight: 700,
                          fontSize: "0.78rem",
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

          {/* ACCOUNT PROFILE (Inside ERP Sidebar — never auto signs out) */}
          {tab === "account" && (
            <section style={{ background: t.surface, padding: "1.5rem", borderRadius: 20, border: `1px solid ${t.border}`, display: "grid", gap: 12 }}>
              <h2 style={{ margin: 0, fontSize: "1.2rem" }}>Founder Account Profile</h2>
              <div style={{ fontSize: "0.92rem" }}><strong>Email:</strong> {founderEmail}</div>
              <div style={{ fontSize: "0.92rem" }}><strong>MFA Level:</strong> <span style={{ color: "#A88444", fontWeight: 700 }}>{aal}</span></div>
              <div style={{ fontSize: "0.92rem" }}><strong>Role:</strong> Founder (Global Administrator)</div>
              <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
                <ViraButton variant="btn-editorial-outline" theme={theme} href="/settings">
                  Open Settings &amp; Session
                </ViraButton>
              </div>
            </section>
          )}
        </div>
      </div>

      <SculptedBottomNav
        items={["Catalogue", "Features", "Bench", "Account"]}
        activeItem={tab === "catalogue" ? "Catalogue" : tab === "features" ? "Features" : tab === "bench" ? "Bench" : "Account"}
        onSelect={(item) => setTab(item.toLowerCase())}
        onOrbClick={toggleTheme}
        theme={theme}
      />
    </div>
  );
}
