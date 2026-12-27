"use client";

import { useState } from "react";
import { VIRA_THEMES } from "@vira/core";
import {
  MobileTopHeader,
  ViraNavbar,
  SculptedBottomNav,
  ViraLoader,
  ViraButton,
} from "@vira/ui";

export default function StudioClient({ initialConfig, initialProfile, initialProjects = [], initialDispatches = [] }) {
  const [theme, setTheme] = useState(initialConfig?.active_theme || "white");
  const [navVariant, setNavVariant] = useState(initialConfig?.active_navbar || "nav-liquid-mercury-foil");
  const [loaderVariant, setLoaderVariant] = useState(initialConfig?.active_loader || "loader-vira-corner-5s");
  const [btnVariant, setBtnVariant] = useState(initialConfig?.active_button || "btn-magnetic-primary");

  const [profile, setProfile] = useState({
    owner_name: initialProfile?.owner_name || "Samuel Adjetey Mensah",
    kicker: initialProfile?.kicker || "VERIFIED IDENTITY OF RÉSUMÉ AND ACHIEVEMENT",
    headline: initialProfile?.headline || "Verified Identity of Craft & Achievement",
    bio: initialProfile?.bio || "An immutable cryptographic standard for professional credentials, peer reviews, and creative histories.",
    verified_entries_count: initialProfile?.verified_entries_count ?? 48,
    issuers_count: initialProfile?.issuers_count ?? 12,
    record_started_year: initialProfile?.record_started_year || "2019",
    resume_url: initialProfile?.resume_url || "",
  });

  const [projects, setProjects] = useState(initialProjects);
  const [dispatches, setDispatches] = useState(initialDispatches);
  const [newProj, setNewProj] = useState({ slug: "", category: "SYSTEMS ARCHITECTURE", year: "2026", title: "", summary: "", metric: "", image_url: "" });
  const [newDisp, setNewDisp] = useState({ tag: "RELEASE", title: "", excerpt: "", published_label: "Today" });
  const [statusMsg, setStatusMsg] = useState("");
  const [uploading, setUploading] = useState(false);

  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  const toggleTheme = () => setTheme((prev) => (prev === "white" ? "black" : "white"));

  const inputStyle = {
    width: "100%",
    padding: "9px 12px",
    borderRadius: 10,
    background: t.bg,
    color: t.text,
    border: `1px solid ${t.border}`,
    boxSizing: "border-box",
    fontSize: "0.86rem",
  };

  async function saveProfile(e) {
    e.preventDefault();
    setStatusMsg("Saving flagship profile...");
    const res = await fetch("/api/studio/publish", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "profile", ...profile }),
    });
    const data = await res.json();
    setStatusMsg(res.ok ? "Flagship profile published to live portfolio!" : `Error: ${data.error}`);
  }

  async function handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setStatusMsg("Requesting Cloudinary upload signature...");
    try {
      const sigRes = await fetch("/api/studio/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ folder: "vira/portfolio" }),
      });
      const sigData = await sigRes.json();
      if (!sigRes.ok) {
        setStatusMsg(sigData.error || "Cloudinary not configured.");
        return;
      }
      const form = new FormData();
      form.append("file", file);
      form.append("api_key", sigData.apiKey);
      form.append("timestamp", String(sigData.timestamp));
      form.append("folder", sigData.folder);
      form.append("signature", sigData.signature);

      const upRes = await fetch(sigData.uploadUrl, { method: "POST", body: form });
      const upJson = await upRes.json();
      if (upRes.ok && upJson.secure_url) {
        setNewProj((prev) => ({ ...prev, image_url: upJson.secure_url }));
        setStatusMsg("Uploaded to Cloudinary! Ready to publish project.");
      } else {
        setStatusMsg(`Upload failed: ${upJson.error?.message || "Unknown error"}`);
      }
    } catch (err) {
      setStatusMsg(`Upload error: ${err.message}`);
    } finally {
      setUploading(false);
    }
  }

  async function publishProject(e) {
    e.preventDefault();
    setStatusMsg("Publishing project...");
    const res = await fetch("/api/studio/publish", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "project", ...newProj }),
    });
    const data = await res.json();
    if (!res.ok) return setStatusMsg(`Error: ${data.error}`);
    setProjects((prev) => [data.project, ...prev.filter((p) => p.id !== data.project.id)]);
    setNewProj({ slug: "", category: "SYSTEMS ARCHITECTURE", year: "2026", title: "", summary: "", metric: "", image_url: "" });
    setStatusMsg(`Published project "${data.project.title}"!`);
  }

  async function publishDispatch(e) {
    e.preventDefault();
    setStatusMsg("Publishing dispatch...");
    const res = await fetch("/api/studio/publish", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "dispatch", ...newDisp }),
    });
    const data = await res.json();
    if (!res.ok) return setStatusMsg(`Error: ${data.error}`);
    setDispatches((prev) => [data.dispatch, ...prev]);
    setNewDisp({ tag: "RELEASE", title: "", excerpt: "", published_label: "Today" });
    setStatusMsg(`Published dispatch "${data.dispatch.title}"!`);
  }

  return (
    <div className="vira-page-pad" style={{ minHeight: "100vh", background: t.bg, color: t.text, transition: "background 200ms ease, color 200ms ease" }}>
      <MobileTopHeader ownerName="Portfolio Studio" current="system" theme={theme} onToggleTheme={toggleTheme} />
      <ViraNavbar variant={navVariant} current="system" theme={theme} onToggleTheme={toggleTheme} />

      <main style={{ width: "100%", margin: 0, padding: "1.5rem 24px", display: "grid", gap: "1.5rem", boxSizing: "border-box" }}>
        <section style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 20, padding: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <p style={{ color: "#6D4AFF", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.14em", margin: 0 }}>
              VIRA · PORTFOLIO STUDIO (PHASE 2)
            </p>
            <h1 style={{ margin: "0.25rem 0 0", fontSize: "1.55rem" }}>Live Content Publisher &amp; Component Previewer</h1>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <ViraButton variant="btn-editorial-outline" theme={theme} href="/">View Live Portfolio →</ViraButton>
            <ViraButton variant="btn-editorial-outline" theme={theme} href="/system">← System Console</ViraButton>
          </div>
        </section>

        {statusMsg && (
          <div style={{ padding: "12px 16px", borderRadius: 14, background: t.surface, border: `1.5px solid ${t.gold}`, fontWeight: 600, fontSize: "0.88rem" }}>
            {statusMsg}
          </div>
        )}

        {/* Flagship Profile & KPI Editor */}
        <section style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 20, padding: "1.5rem", display: "grid", gap: 12 }}>
          <h2 style={{ margin: 0, fontSize: "1.15rem" }}>1. Flagship Hero &amp; KPI Strip</h2>
          <form onSubmit={saveProfile} style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
            <label style={{ fontSize: "0.8rem" }}>Headline <input style={inputStyle} value={profile.headline} onChange={(e) => setProfile({ ...profile, headline: e.target.value })} /></label>
            <label style={{ fontSize: "0.8rem" }}>Owner Name <input style={inputStyle} value={profile.owner_name} onChange={(e) => setProfile({ ...profile, owner_name: e.target.value })} /></label>
            <label style={{ fontSize: "0.8rem" }}>Verified Entries <input type="number" style={inputStyle} value={profile.verified_entries_count} onChange={(e) => setProfile({ ...profile, verified_entries_count: Number(e.target.value) })} /></label>
            <label style={{ fontSize: "0.8rem" }}>Issuers Linked <input type="number" style={inputStyle} value={profile.issuers_count} onChange={(e) => setProfile({ ...profile, issuers_count: Number(e.target.value) })} /></label>
            <label style={{ fontSize: "0.8rem" }}>Record Started <input style={inputStyle} value={profile.record_started_year} onChange={(e) => setProfile({ ...profile, record_started_year: e.target.value })} /></label>
            <label style={{ fontSize: "0.8rem" }}>Résumé URL <input style={inputStyle} placeholder="https://..." value={profile.resume_url} onChange={(e) => setProfile({ ...profile, resume_url: e.target.value })} /></label>
            <label style={{ fontSize: "0.8rem", gridColumn: "1 / -1" }}>Bio / Monograph Lead <textarea rows={2} style={inputStyle} value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} /></label>
            <div>
              <button type="submit" className="vira-knob-btn" style={{ padding: "10px 20px", borderRadius: 999, border: "none", fontWeight: 700, cursor: "pointer" }}>
                Save &amp; Publish Profile
              </button>
            </div>
          </form>
        </section>

        {/* Publish Project + Cloudinary Upload */}
        <section style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 20, padding: "1.5rem", display: "grid", gap: 12 }}>
          <h2 style={{ margin: 0, fontSize: "1.15rem" }}>2. Publish Project ({projects.length} live)</h2>
          <form onSubmit={publishProject} style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
            <input required placeholder="Slug (e.g. vira-v2)" style={inputStyle} value={newProj.slug} onChange={(e) => setNewProj({ ...newProj, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-") })} />
            <input required placeholder="Category" style={inputStyle} value={newProj.category} onChange={(e) => setNewProj({ ...newProj, category: e.target.value })} />
            <input required placeholder="Year" style={inputStyle} value={newProj.year} onChange={(e) => setNewProj({ ...newProj, year: e.target.value })} />
            <input required placeholder="Project Title" style={inputStyle} value={newProj.title} onChange={(e) => setNewProj({ ...newProj, title: e.target.value })} />
            <input required placeholder="Metric (e.g. 99.99% uptime)" style={inputStyle} value={newProj.metric} onChange={(e) => setNewProj({ ...newProj, metric: e.target.value })} />
            <label style={{ fontSize: "0.78rem", color: t.muted }}>
              Cloudinary Image:
              <input type="file" accept="image/*" disabled={uploading} onChange={handleImageUpload} style={{ display: "block", marginTop: 4 }} />
            </label>
            <textarea required rows={2} placeholder="Project summary..." style={{ ...inputStyle, gridColumn: "1 / -1" }} value={newProj.summary} onChange={(e) => setNewProj({ ...newProj, summary: e.target.value })} />
            <div>
              <button type="submit" className="vira-knob-btn" style={{ padding: "10px 20px", borderRadius: 999, border: "none", fontWeight: 700, cursor: "pointer" }}>
                Publish Project
              </button>
            </div>
          </form>
        </section>

        {/* Publish Dispatch */}
        <section style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 20, padding: "1.5rem", display: "grid", gap: 12 }}>
          <h2 style={{ margin: 0, fontSize: "1.15rem" }}>3. Publish Live Dispatch ({dispatches.length} live)</h2>
          <form onSubmit={publishDispatch} style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
            <input required placeholder="Tag (RELEASE, ARCHITECTURE)" style={inputStyle} value={newDisp.tag} onChange={(e) => setNewDisp({ ...newDisp, tag: e.target.value })} />
            <input required placeholder="Dispatch Title" style={inputStyle} value={newDisp.title} onChange={(e) => setNewDisp({ ...newDisp, title: e.target.value })} />
            <input required placeholder="Date Label (Today)" style={inputStyle} value={newDisp.published_label} onChange={(e) => setNewDisp({ ...newDisp, published_label: e.target.value })} />
            <textarea required rows={2} placeholder="Dispatch excerpt..." style={{ ...inputStyle, gridColumn: "1 / -1" }} value={newDisp.excerpt} onChange={(e) => setNewDisp({ ...newDisp, excerpt: e.target.value })} />
            <div>
              <button type="submit" className="vira-knob-btn" style={{ padding: "10px 20px", borderRadius: 999, border: "none", fontWeight: 700, cursor: "pointer" }}>
                Publish Dispatch
              </button>
            </div>
          </form>
        </section>

        {/* Component Variant Previewer */}
        <section style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 20, padding: "1.5rem", display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", fontSize: "0.85rem" }}>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <select value={navVariant} onChange={(e) => setNavVariant(e.target.value)} style={{ ...inputStyle, width: "auto" }}>
              <option value="nav-liquid-mercury-foil">Navbar: Liquid Mercury</option>
              <option value="nav-3d-glass-deck">Navbar: 3D Glass Deck</option>
              <option value="nav-orbital-arc">Navbar: Orbital Arc</option>
              <option value="nav-pill-in-pill">Navbar: Pill-in-Pill</option>
              <option value="nav-notched-folder">Navbar: Notched Folder</option>
            </select>
            <select value={loaderVariant} onChange={(e) => setLoaderVariant(e.target.value)} style={{ ...inputStyle, width: "auto" }}>
              <option value="loader-vira-corner-5s">Loader: Gold Corner 5s</option>
              <option value="loader-hairline-progress">Loader: Hairline Progress</option>
              <option value="loader-skeleton-shimmer">Loader: Skeleton Shimmer</option>
            </select>
            <select value={btnVariant} onChange={(e) => setBtnVariant(e.target.value)} style={{ ...inputStyle, width: "auto" }}>
              <option value="btn-magnetic-primary">Button: Royal Violet Pill</option>
              <option value="btn-editorial-outline">Button: Editorial Outline</option>
              <option value="btn-pill-elevated">Button: Pill Elevated</option>
            </select>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <ViraLoader variant={loaderVariant} theme={theme} />
            <ViraButton variant={btnVariant} theme={theme}>Preview Button →</ViraButton>
          </div>
        </section>
      </main>

      <SculptedBottomNav items={["Home", "Studio", "System", "Settings"]} activeItem="Studio" onOrbClick={toggleTheme} theme={theme} />
    </div>
  );
}
