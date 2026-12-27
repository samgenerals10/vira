"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { VIRA_THEMES } from "@vira/core";
import { MobileTopHeader, ViraNavbar, SculptedBottomNav } from "@vira/ui";

export default function VerifyLedgerPage() {
  const [theme, setTheme] = useState("white");
  const [hashQuery, setHashQuery] = useState("");
  const [credentials, setCredentials] = useState([]);
  const [loading, setLoading] = useState(true);

  const t = VIRA_THEMES[theme];
  const toggleTheme = () => setTheme((prev) => (prev === "white" ? "black" : "white"));

  async function fetchCredentials(hash = "") {
    setLoading(true);
    try {
      const url = hash ? `/api/credentials?hash=${encodeURIComponent(hash.trim())}` : "/api/credentials";
      const res = await fetch(url);
      const data = await res.json();
      setCredentials(data.credentials || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCredentials();
  }, []);

  return (
    <div className="vira-page-pad" style={{ minHeight: "100vh", background: t.bg, color: t.text }}>
      <MobileTopHeader ownerName="VIRA Trust Ledger" current="explore" theme={theme} onToggleTheme={toggleTheme} />
      <ViraNavbar variant="nav-liquid-mercury-foil" current="explore" theme={theme} onToggleTheme={toggleTheme} />

      <main style={{ width: "100%", margin: 0, padding: "1.5rem 24px", display: "grid", gap: "1.5rem", boxSizing: "border-box" }}>
        <section
          style={{
            background: "radial-gradient(circle at 82% 78%, rgba(109, 74, 255, 0.72) 0%, rgba(49, 28, 128, 0.55) 38%, #09090D 78%)",
            color: "#FFFFFF",
            borderRadius: 24,
            padding: "2rem",
          }}
        >
          <p style={{ color: "#C5A46D", fontSize: "0.74rem", fontWeight: 700, letterSpacing: "0.14em", margin: "0 0 0.4rem" }}>
            VIRA VERSION 3 · TRUST &amp; VERIFICATION LEDGER
          </p>
          <h1 style={{ margin: "0 0 0.6rem", fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)" }}>Cryptographic Credential Verification</h1>
          <p style={{ color: "rgba(255,255,255,0.78)", maxWidth: 620, margin: "0 0 1.25rem", fontSize: "0.94rem" }}>
            Inspect any VIRA SHA-256 credential digest to confirm issuer authenticity, subject identity, and attestation status.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchCredentials(hashQuery);
            }}
            style={{ display: "flex", gap: 10, flexWrap: "wrap", maxWidth: 620 }}
          >
            <input
              placeholder="Paste credential hash (e.g. vira_sha256_9f8d4b2a1c7e)"
              value={hashQuery}
              onChange={(e) => setHashQuery(e.target.value)}
              style={{ flex: "1 1 260px", padding: "10px 14px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.22)", background: "rgba(255,255,255,0.1)", color: "#FFFFFF", fontSize: "0.9rem" }}
            />
            <button type="submit" className="vira-knob-btn" style={{ padding: "10px 20px", borderRadius: 999, border: "none", fontWeight: 700, cursor: "pointer" }}>
              Verify Hash
            </button>
            {hashQuery && (
              <button
                type="button"
                onClick={() => {
                  setHashQuery("");
                  fetchCredentials("");
                }}
                style={{ padding: "10px 16px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.25)", background: "transparent", color: "#FFFFFF", cursor: "pointer" }}
              >
                Reset
              </button>
            )}
          </form>
        </section>

        <section style={{ display: "grid", gap: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2 style={{ margin: 0, fontSize: "1.2rem" }}>Verified Credentials ({credentials.length})</h2>
            <Link href="/workspace" style={{ color: "#6D4AFF", fontWeight: 700, textDecoration: "none", fontSize: "0.88rem" }}>
              Submit Credential Claim →
            </Link>
          </div>

          {loading ? (
            <p style={{ color: t.muted }}>Loading trust ledger...</p>
          ) : credentials.length === 0 ? (
            <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 16, padding: "1.25rem", color: t.muted }}>
              No matching verified credential found for that digest.
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 14 }}>
              {credentials.map((c) => (
                <article key={c.id} className="vira-hover-item" style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 18, padding: "1.25rem", display: "grid", gap: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "#6D4AFF" }}>{c.issuer_name} · {c.issued_year}</span>
                    <span style={{ fontSize: "0.7rem", fontWeight: 700, padding: "2px 9px", borderRadius: 999, background: "#ECFDF5", color: "#059669" }}>
                      ● {c.status.toUpperCase()}
                    </span>
                  </div>
                  <h3 style={{ margin: 0, fontSize: "1.02rem" }}>{c.title}</h3>
                  <div style={{ fontSize: "0.84rem", color: t.muted }}>Subject: <strong>{c.subject_name}</strong></div>
                  <code style={{ fontSize: "0.76rem", padding: "6px 10px", borderRadius: 8, background: t.bg, border: `1px solid ${t.border}`, wordBreak: "break-all" }}>
                    {c.credential_hash}
                  </code>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <SculptedBottomNav items={["Home", "Explore", "System", "Menu"]} activeItem="Explore" onOrbClick={toggleTheme} theme={theme} />
    </div>
  );
}
