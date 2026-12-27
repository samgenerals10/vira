"use client";

import { useState } from "react";
import Link from "next/link";
import { VIRA_THEMES } from "@vira/core";
import { MobileTopHeader, ViraNavbar, SculptedBottomNav } from "@vira/ui";

const PROFILE_FAMILIES = [
  "Engineering & Tech",
  "Design & Creative",
  "Executive & Consulting",
  "Academic & Research",
  "Educator & Mentor",
  "Founder & Venture",
];

export default function OnboardingPage() {
  const [theme, setTheme] = useState("white");
  const [form, setForm] = useState({
    slug: "",
    display_name: "",
    profile_family: "Engineering & Tech",
    headline: "",
    bio: "",
    theme: "white",
  });
  const [status, setStatus] = useState("");
  const [createdUrl, setCreatedUrl] = useState("");
  const [busy, setBusy] = useState(false);

  const t = VIRA_THEMES[theme];
  const toggleTheme = () => setTheme((prev) => (prev === "white" ? "black" : "white"));

  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 10,
    background: t.bg,
    color: t.text,
    border: `1px solid ${t.border}`,
    boxSizing: "border-box",
    fontSize: "0.9rem",
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setStatus("");
    try {
      const res = await fetch("/api/saas/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus(data.error || "Could not create portfolio.");
      } else {
        setCreatedUrl(data.shareUrl);
        setStatus(`Portfolio live at ${data.shareUrl}!`);
      }
    } catch (err) {
      setStatus(`Network error: ${err.message}`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="vira-page-pad" style={{ minHeight: "100vh", background: t.bg, color: t.text }}>
      <MobileTopHeader ownerName="VIRA Onboarding" current="explore" theme={theme} onToggleTheme={toggleTheme} />
      <ViraNavbar variant="nav-liquid-mercury-foil" current="explore" theme={theme} onToggleTheme={toggleTheme} />

      <main style={{ maxWidth: 720, margin: "0 auto", padding: "2rem 24px", display: "grid", gap: "1.5rem" }}>
        <section style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 24, padding: "1.75rem" }}>
          <p style={{ color: "#6D4AFF", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.14em", margin: "0 0 0.4rem" }}>
            VIRA SAAS ONBOARDING
          </p>
          <h1 style={{ margin: "0 0 0.5rem", fontSize: "1.65rem" }}>Claim Your Shareable VIRA Portfolio</h1>
          <p style={{ margin: "0 0 1.5rem", color: t.muted, fontSize: "0.9rem" }}>
            Sign in first at <Link href="/login" style={{ color: "#6D4AFF", fontWeight: 700 }}>/login</Link> if you are not authenticated, then claim your public <code>/p/&lt;slug&gt;</code> URL.
          </p>

          <form onSubmit={handleSubmit} style={{ display: "grid", gap: 14 }}>
            <label style={{ fontSize: "0.82rem", fontWeight: 600 }}>
              Shareable URL Slug (e.g. <code>ada-lovelace</code> → <code>/p/ada-lovelace</code>)
              <input
                required
                placeholder="your-name"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-") })}
                style={inputStyle}
              />
            </label>
            <label style={{ fontSize: "0.82rem", fontWeight: 600 }}>
              Full Name / Brand Name
              <input required placeholder="Ada Lovelace" value={form.display_name} onChange={(e) => setForm({ ...form, display_name: e.target.value })} style={inputStyle} />
            </label>
            <label style={{ fontSize: "0.82rem", fontWeight: 600 }}>
              Profile Family
              <select value={form.profile_family} onChange={(e) => setForm({ ...form, profile_family: e.target.value })} style={inputStyle}>
                {PROFILE_FAMILIES.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </label>
            <label style={{ fontSize: "0.82rem", fontWeight: 600 }}>
              Headline
              <input required placeholder="Principal Systems Engineer & Author" value={form.headline} onChange={(e) => setForm({ ...form, headline: e.target.value })} style={inputStyle} />
            </label>
            <label style={{ fontSize: "0.82rem", fontWeight: 600 }}>
              Bio / Monograph Summary
              <textarea required rows={3} placeholder="Tell the world about your verified work and achievements..." value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} style={inputStyle} />
            </label>

            <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <button type="submit" disabled={busy} className="vira-knob-btn" style={{ padding: "11px 24px", borderRadius: 999, border: "none", fontWeight: 700, cursor: "pointer" }}>
                {busy ? "Creating..." : "Launch Portfolio →"}
              </button>
              {createdUrl && (
                <Link href={createdUrl} style={{ color: "#10B981", fontWeight: 700, textDecoration: "none" }}>
                  Open Live URL ({createdUrl}) →
                </Link>
              )}
            </div>
            {status && <div style={{ fontSize: "0.88rem", fontWeight: 600, color: createdUrl ? "#10B981" : "#6D4AFF" }}>{status}</div>}
          </form>
        </section>
      </main>

      <SculptedBottomNav items={["Home", "Explore", "System", "Menu"]} activeItem="Explore" onOrbClick={toggleTheme} theme={theme} />
    </div>
  );
}
