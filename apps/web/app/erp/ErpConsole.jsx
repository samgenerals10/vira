"use client";

import { useState } from "react";
import { VIRA_THEMES } from "@vira/core";
import {
  MobileTopHeader,
  ViraNavbar,
  SculptedBottomNav,
  CataloguePreviewCard,
  ViraButton,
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
  const [theme, setTheme] = useState(initialConfig?.active_theme || "white");
  const [activeConfig, setActiveConfig] = useState(initialConfig || {});
  const [tab, setTab] = useState("catalogue");
  const [familyFilter, setFamilyFilter] = useState("all");
  const [features, setFeatures] = useState(initialFeatures);
  const [catalogue, setCatalogue] = useState(initialCatalogue);
  const [audits, setAudits] = useState(initialAudits);
  const [reason, setReason] = useState("Founder release update");
  const [msg, setMsg] = useState("");
  const [healthResult, setHealthResult] = useState(null);

  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  async function toggleTheme() {
    const next = theme === "white" ? "black" : "white";
    setTheme(next);
    await fetch("/api/erp/active-design", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active_theme: next }),
    });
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
    setMsg(`Applying ${item.component_key} across live app...`);
    const res = await fetch("/api/erp/active-design", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: item.component_key }),
    });
    const data = await res.json();
    if (!res.ok) return setMsg(`Error: ${data.error}`);
    setActiveConfig(data.config);
    setMsg(`Applied ${item.component_key} to the live application.`);
  }

  async function handleFeatureChange(key, nextState) {
    setMsg(`Updating ${key} → ${nextState}...`);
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
  }

  async function handleToggleCatalogue(item) {
    const nextStatus = item.status === "Active" ? "Paused" : "Active";
    setMsg(`Setting ${item.component_key} → ${nextStatus}...`);
    const res = await fetch("/api/erp/catalogue", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ component_key: item.component_key, status: nextStatus }),
    });
    const data = await res.json();
    if (!res.ok) return setMsg(`Error: ${data.error}`);
    setCatalogue((prev) => prev.map((c) => (c.component_key === item.component_key ? data.component : c)));
    setMsg(`${item.component_key} is now ${nextStatus}.`);
  }

  async function runTestBench() {
    setMsg("Running live Deployment Test Bench checks...");
    const res = await fetch("/api/erp/health");
    const data = await res.json();
    setHealthResult(data);
    setMsg(res.ok ? "All Phase 1 & 2 Deployment Test Bench checks passed." : `Check failed: ${data.error}`);
  }

  const tabs = [
    ["catalogue", "Design Catalogue"],
    ["features", "Feature Lifecycle"],
    ["tenants", "Users & Tenants"],
    ["audits", "Audit Log"],
    ["bench", "Test Bench"],
  ];

  const filteredCatalogue =
    familyFilter === "all" ? catalogue : catalogue.filter((c) => c.family === familyFilter);

  return (
    <div className="vira-page-pad" style={{ minHeight: "100vh", background: t.bg, color: t.text, transition: "background 200ms ease, color 200ms ease" }}>
      <MobileTopHeader ownerName="Founder ERP" current="erp" theme={theme} onToggleTheme={toggleTheme} />
      <ViraNavbar
        variant={activeConfig?.active_navbar || "nav-liquid-mercury-foil"}
        current="erp"
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "1.5rem 1.25rem", display: "grid", gap: "1.5rem" }}>
        {/* Sculpted ERP Hero Banner */}
        <section
          style={{
            background: t.surface,
            border: `1px solid ${t.border}`,
            borderRadius: 24,
            padding: "1.5rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div>
            <p style={{ color: t.gold, fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.14em", margin: 0 }}>
              VIRA · MANAGEMENT ERP (MVE)
            </p>
            <h1 style={{ margin: "0.25rem 0 0", fontSize: "1.75rem" }}>Founder Control Plane</h1>
            <p style={{ margin: "0.35rem 0 0", fontSize: "0.85rem", color: t.muted }}>
              {founderEmail} · <strong style={{ color: t.gold }}>{aal} MFA ✓</strong>
            </p>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <ViraButton variant="btn-editorial-outline" theme={theme} href="/studio">
              Open Studio
            </ViraButton>
            <ViraButton variant="btn-magnetic-primary" theme={theme} onClick={() => { setTab("bench"); runTestBench(); }}>
              Run Test Bench
            </ViraButton>
          </div>
        </section>

        {/* Notched Folder-Style ERP Tabs */}
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4 }}>
          {tabs.map(([id, label]) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                style={{
                  padding: "10px 18px",
                  borderRadius: 999,
                  border: `1px solid ${active ? t.gold : t.border}`,
                  background: active ? t.gold : t.surface,
                  color: active ? "#0A0A0A" : t.text,
                  fontWeight: 700,
                  fontSize: "0.84rem",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                {label}
              </button>
            );
          })}
        </div>

        {msg && (
          <div style={{ padding: "10px 16px", borderRadius: 12, background: t.surface, border: `1px solid ${t.gold}`, color: t.gold, fontSize: "0.88rem" }}>
            {msg}
          </div>
        )}

        {/* VISUAL DESIGN CATALOGUE */}
        {tab === "catalogue" && (
          <section style={{ display: "grid", gap: "1.25rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: "1.25rem" }}>Visual Design Catalogue ({filteredCatalogue.length})</h2>
                <p style={{ margin: "0.25rem 0 0", fontSize: "0.85rem", color: t.muted }}>
                  Live Day &amp; Night previews of your approved VIRA components.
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
                        background: act ? t.gold : "transparent",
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

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 18 }}>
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

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14 }}>
              {features.map((f) => (
                <div key={f.key} style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 18, padding: "1.1rem 1.25rem", display: "grid", gap: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <strong style={{ fontSize: "0.98rem" }}>{f.key}</strong>
                    <span style={{ fontSize: "0.75rem", color: t.muted }}>v{f.version}</span>
                  </div>
                  <select
                    value={f.lifecycle_state}
                    onChange={(e) => handleFeatureChange(f.key, e.target.value)}
                    style={{ background: t.bg, color: t.gold, border: `1px solid ${t.border}`, padding: "8px 10px", borderRadius: 10, fontWeight: 700 }}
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
                  <strong style={{ color: t.gold }}>{a.action}</strong> · {a.resource_id} · <span style={{ color: t.muted }}>{a.reason}</span>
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
      </div>

      <SculptedBottomNav
        items={["Catalogue", "Features", "Audits", "Bench"]}
        activeItem={tab === "catalogue" ? "Catalogue" : tab === "features" ? "Features" : tab === "audits" ? "Audits" : "Bench"}
        onSelect={(item) => setTab(item.toLowerCase())}
        onOrbClick={toggleTheme}
        theme={theme}
      />
    </div>
  );
}
