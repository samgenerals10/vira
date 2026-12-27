"use client";

import { useState } from "react";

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
}) {
  const [tab, setTab] = useState("features");
  const [features, setFeatures] = useState(initialFeatures);
  const [audits, setAudits] = useState(initialAudits);
  const [reason, setReason] = useState("Founder release update");
  const [msg, setMsg] = useState("");
  const [healthResult, setHealthResult] = useState(null);

  async function handleFeatureChange(key, nextState) {
    setMsg(`Updating ${key} → ${nextState}...`);
    const res = await fetch("/api/erp/features", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, lifecycle_state: nextState, reason }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMsg(`Error: ${data.error}`);
      return;
    }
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

  async function runTestBench() {
    setMsg("Running live Deployment Test Bench checks...");
    const res = await fetch("/api/erp/health");
    const data = await res.json();
    setHealthResult(data);
    setMsg(res.ok ? "All Phase 1 Deployment Test Bench checks passed." : `Check failed: ${data.error}`);
  }

  const tabs = [
    ["features", "Feature Lifecycle"],
    ["tenants", "Users & Tenants"],
    ["catalogue", "Design Catalogue"],
    ["audits", "Audit Log"],
    ["bench", "Deployment Test Bench"],
  ];

  return (
    <main style={{ minHeight: "100vh", padding: "2rem", maxWidth: 1100, margin: "0 auto" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #2C2C2C", paddingBottom: "1rem", marginBottom: "1.5rem", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <p style={{ color: "#C5A46D", letterSpacing: "0.16em", fontSize: "0.8rem", margin: 0 }}>
            VIRA · MANAGEMENT ERP (MVE)
          </p>
          <h1 style={{ margin: "0.25rem 0 0", fontSize: "1.75rem" }}>Founder Control Plane</h1>
        </div>
        <div style={{ textAlign: "right", fontSize: "0.85rem", color: "#858585" }}>
          <div>{founderEmail} · <strong style={{ color: "#C5A46D" }}>{aal}</strong></div>
          <a href="/login" style={{ color: "#F5F3EF" }}>Session / MFA</a>
        </div>
      </header>

      <nav style={{ display: "flex", gap: 8, marginBottom: "1.5rem", flexWrap: "wrap" }}>
        {tabs.map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            style={{
              padding: "8px 16px",
              borderRadius: 999,
              border: "1px solid",
              borderColor: tab === id ? "#C5A46D" : "#333",
              background: tab === id ? "#C5A46D" : "#171717",
              color: tab === id ? "#0A0A0A" : "#F5F3EF",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {label}
          </button>
        ))}
      </nav>

      {msg && <p style={{ color: "#C5A46D", marginBottom: "1rem", fontSize: "0.9rem" }}>{msg}</p>}

      {tab === "features" && (
        <section style={{ background: "#171717", padding: "1.5rem", borderRadius: 12, border: "1px solid #2C2C2C" }}>
          <div style={{ marginBottom: "1rem" }}>
            <label style={{ fontSize: "0.85rem", color: "#858585" }}>
              Audit Reason for State Change:
              <input
                type="text"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                style={{ marginLeft: 10, padding: "6px 10px", background: "#0A0A0A", color: "#F5F3EF", border: "1px solid #333", borderRadius: 6, width: 280 }}
              />
            </label>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #2C2C2C", color: "#C5A46D", textAlign: "left" }}>
                <th style={{ padding: "8px 6px" }}>Module Key</th>
                <th style={{ padding: "8px 6px" }}>Current State</th>
                <th style={{ padding: "8px 6px" }}>Version</th>
                <th style={{ padding: "8px 6px" }}>Transition</th>
              </tr>
            </thead>
            <tbody>
              {features.map((f) => (
                <tr key={f.key} style={{ borderBottom: "1px solid #242424" }}>
                  <td style={{ padding: "10px 6px", fontWeight: 600 }}>{f.key}</td>
                  <td style={{ padding: "10px 6px", color: "#C5A46D" }}>{f.lifecycle_state}</td>
                  <td style={{ padding: "10px 6px", color: "#858585" }}>v{f.version}</td>
                  <td style={{ padding: "10px 6px" }}>
                    <select
                      value={f.lifecycle_state}
                      onChange={(e) => handleFeatureChange(f.key, e.target.value)}
                      style={{ background: "#0A0A0A", color: "#F5F3EF", border: "1px solid #333", padding: "5px 8px", borderRadius: 6 }}
                    >
                      {LIFECYCLE_STATES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {tab === "tenants" && (
        <section style={{ background: "#171717", padding: "1.5rem", borderRadius: 12, border: "1px solid #2C2C2C" }}>
          <h2 style={{ marginTop: 0, fontSize: "1.1rem" }}>Workspaces &amp; Tenants ({initialTenants.length})</h2>
          {initialTenants.length === 0 ? (
            <p style={{ color: "#858585" }}>No tenants created yet (founder profile is created in Phase 2).</p>
          ) : (
            <ul>
              {initialTenants.map((t) => (
                <li key={t.id}>{t.name} ({t.slug}) — {t.kind}</li>
              ))}
            </ul>
          )}
        </section>
      )}

      {tab === "catalogue" && (
        <section style={{ background: "#171717", padding: "1.5rem", borderRadius: 12, border: "1px solid #2C2C2C" }}>
          <h2 style={{ marginTop: 0, fontSize: "1.1rem" }}>Design &amp; Component Catalogue ({initialCatalogue.length})</h2>
          {initialCatalogue.length === 0 ? (
            <p style={{ color: "#858585" }}>No components registered yet.</p>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid #2C2C2C", color: "#C5A46D", textAlign: "left" }}>
                  <th style={{ padding: "8px 6px" }}>Component Key</th>
                  <th style={{ padding: "8px 6px" }}>Family</th>
                  <th style={{ padding: "8px 6px" }}>Version</th>
                  <th style={{ padding: "8px 6px" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {initialCatalogue.map((c) => (
                  <tr key={c.id || c.component_key} style={{ borderBottom: "1px solid #242424" }}>
                    <td style={{ padding: "9px 6px", fontWeight: 600 }}>{c.component_key}</td>
                    <td style={{ padding: "9px 6px", color: "#858585" }}>{c.family}</td>
                    <td style={{ padding: "9px 6px", color: "#858585" }}>v{c.semver}</td>
                    <td style={{ padding: "9px 6px", color: "#C5A46D" }}>{c.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      )}

      {tab === "audits" && (
        <section style={{ background: "#171717", padding: "1.5rem", borderRadius: 12, border: "1px solid #2C2C2C" }}>
          <h2 style={{ marginTop: 0, fontSize: "1.1rem" }}>Recent Audit Events</h2>
          {audits.length === 0 ? (
            <p style={{ color: "#858585" }}>No audit events recorded yet.</p>
          ) : (
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {audits.map((a) => (
                <li key={a.id} style={{ padding: "8px 0", borderBottom: "1px solid #242424", fontSize: "0.85rem" }}>
                  <strong style={{ color: "#C5A46D" }}>{a.action}</strong> · {a.resource_id} ·{" "}
                  <span style={{ color: "#858585" }}>{a.reason}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {tab === "bench" && (
        <section style={{ background: "#171717", padding: "1.5rem", borderRadius: 12, border: "1px solid #2C2C2C" }}>
          <h2 style={{ marginTop: 0, fontSize: "1.1rem" }}>Deployment Test Bench</h2>
          <p style={{ color: "#858585", fontSize: "0.9rem" }}>
            Verify live database connectivity, Owner MFA (aal2) enforcement, and environment routing on this deployment.
          </p>
          <button
            onClick={runTestBench}
            style={{ padding: "10px 18px", background: "#C5A46D", color: "#0A0A0A", fontWeight: 700, border: "none", borderRadius: 8, cursor: "pointer" }}
          >
            Run Live Health &amp; Gate Check
          </button>
          {healthResult && (
            <pre style={{ marginTop: 16, padding: 14, background: "#0A0A0A", borderRadius: 8, overflowX: "auto", fontSize: "0.85rem", color: "#F5F3EF" }}>
              {JSON.stringify(healthResult, null, 2)}
            </pre>
          )}
        </section>
      )}
    </main>
  );
}
