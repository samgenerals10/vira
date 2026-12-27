"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { VIRA_THEMES } from "@vira/core";
import { MobileTopHeader, ViraNavbar, SculptedBottomNav } from "@vira/ui";

const FAMILIES = [
  "All",
  "Engineering & Tech",
  "Design & Creative",
  "Executive & Consulting",
  "Academic & Research",
  "Educator & Mentor",
  "Founder & Venture",
];

export default function TalentDirectoryPage() {
  const [theme, setTheme] = useState("white");
  const [family, setFamily] = useState("All");
  const [query, setQuery] = useState("");
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  const t = VIRA_THEMES[theme];
  const toggleTheme = () => setTheme((prev) => (prev === "white" ? "black" : "white"));

  useEffect(() => {
    fetch("/api/directory")
      .then((r) => r.json())
      .then((data) => setMembers(data.members || []))
      .finally(() => setLoading(false));
  }, []);

  const filtered = members.filter((m) => {
    const matchFam = family === "All" || m.profile_family === family;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      m.display_name.toLowerCase().includes(q) ||
      m.headline.toLowerCase().includes(q) ||
      m.slug.toLowerCase().includes(q);
    return matchFam && matchQ;
  });

  return (
    <div className="vira-page-pad" style={{ minHeight: "100vh", background: t.bg, color: t.text }}>
      <MobileTopHeader ownerName="Talent Directory" current="explore" theme={theme} onToggleTheme={toggleTheme} />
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
            VIRA VERSION 5 · VERIFIED TALENT DIRECTORY
          </p>
          <h1 style={{ margin: "0 0 0.6rem", fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)" }}>Discover Verified Builders &amp; Leaders</h1>
          <p style={{ color: "rgba(255,255,255,0.78)", maxWidth: 640, margin: "0 0 1.25rem", fontSize: "0.94rem" }}>
            Browse VIRA-verified professionals across all 6 Profile Families, inspect their portfolios, and verify credentials on-ledger.
          </p>
          <input
            placeholder="Search by name, role, or slug..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ width: "min(440px, 100%)", padding: "10px 14px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.25)", background: "rgba(255,255,255,0.1)", color: "#FFFFFF", fontSize: "0.9rem" }}
          />
        </section>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {FAMILIES.map((fam) => {
            const active = family === fam;
            return (
              <button
                key={fam}
                type="button"
                onClick={() => setFamily(fam)}
                className={active ? "vira-knob-btn" : "vira-hover-item"}
                style={{
                  padding: "7px 14px",
                  borderRadius: 999,
                  border: active ? "none" : `1px solid ${t.border}`,
                  background: active ? "#6D4AFF" : t.surface,
                  color: active ? "#FFFFFF" : t.text,
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {fam}
              </button>
            );
          })}
        </div>

        {loading ? (
          <p style={{ color: t.muted }}>Loading verified directory...</p>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
            {/* Always include Flagship Founder */}
            {family === "All" || family === "Engineering & Tech" ? (
              <Link href="/" className="vira-hover-item" style={{ background: t.surface, border: "1.5px solid #6D4AFF", borderRadius: 18, padding: "1.25rem", textDecoration: "none", color: t.text, display: "grid", gap: 6 }}>
                <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "#10B981" }}>● FLAGSHIP · ENGINEERING &amp; TECH</span>
                <strong style={{ fontSize: "1.05rem" }}>Samuel Adjetey Mensah</strong>
                <span style={{ fontSize: "0.84rem", color: t.muted }}>Founder &amp; Principal Systems Architect · VIRA Platform</span>
                <span style={{ fontSize: "0.78rem", color: "#6D4AFF", fontWeight: 700 }}>View Flagship Portfolio →</span>
              </Link>
            ) : null}

            {filtered.map((m) => (
              <Link
                key={m.id}
                href={`/p/${m.slug}`}
                className="vira-hover-item"
                style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 18, padding: "1.25rem", textDecoration: "none", color: t.text, display: "grid", gap: 6 }}
              >
                <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "#6D4AFF" }}>{m.profile_family.toUpperCase()}</span>
                <strong style={{ fontSize: "1.05rem" }}>{m.display_name}</strong>
                <span style={{ fontSize: "0.84rem", color: t.muted }}>{m.headline}</span>
                <span style={{ fontSize: "0.78rem", color: "#10B981", fontWeight: 700 }}>/p/{m.slug} →</span>
              </Link>
            ))}
          </div>
        )}
      </main>

      <SculptedBottomNav items={["Home", "Explore", "System", "Menu"]} activeItem="Explore" onOrbClick={toggleTheme} theme={theme} />
    </div>
  );
}
