"use client";

import { useState } from "react";
import { VIRA_THEMES } from "@vira/core";
import { ViraEffectLayer } from "@vira/animation";
import {
  MobileTopHeader,
  ViraNavbar,
  SculptedBottomNav,
  EditorialBanner,
  ProjectCarousel,
  ExperienceTimeline,
  PostFeed,
} from "@vira/ui";

const FALLBACK_PROJECTS = [
  {
    id: "kentemesh",
    category: "Systems",
    year: "2026",
    title: "KenteMesh",
    summary: "Community mesh networking and observability toolkit for resilient local connectivity.",
    metric: "1.4M events/sec · 99.99% uptime",
  },
  {
    id: "foundations-guild",
    category: "Education",
    year: "2025",
    title: "Foundations Guild",
    summary: "Hands-on systems engineering curriculum and mentorship cohort.",
    metric: "420+ engineers mentored",
  },
  {
    id: "vira-monograph",
    category: "Identity",
    year: "2026",
    title: "VIRA",
    summary: "Clean, verifiable portfolios built for real human work.",
    metric: "Modular Portfolio Platform",
  },
];

const FALLBACK_DISPATCHES = [
  {
    id: "d1",
    tag: "RELEASE",
    title: "Published field notes on KenteMesh",
    excerpt: "Updated architecture notes and latency benchmarks.",
    publishedAt: "Today",
  },
  {
    id: "d2",
    tag: "COHORT",
    title: "Spring mentorship cohort applications open",
    excerpt: "16-week systems engineering fellowship.",
    publishedAt: "Dec 2026",
  },
];

export default function PortfolioClient({
  initialConfig,
  initialProfile,
  initialProjects,
  initialDispatches,
  initialExperiences = [],
}) {
  const [theme, setTheme] = useState(initialConfig?.active_theme || "white");
  const [bottomTab, setBottomTab] = useState("Home");
  const [hireOpen, setHireOpen] = useState(false);
  const [inquiry, setInquiry] = useState({ sender_name: "", sender_email: "", scope: "Advisory / Architecture", message: "" });
  const [inquiryStatus, setInquiryStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;
  const toggleTheme = () => setTheme((prev) => (prev === "white" ? "black" : "white"));

  const projects = initialProjects?.length ? initialProjects : FALLBACK_PROJECTS;
  const posts = initialDispatches?.length
    ? initialDispatches.map((d) => ({
        id: d.id,
        tag: d.tag,
        title: d.title,
        excerpt: d.excerpt,
        publishedAt: d.published_label || "Today",
      }))
    : FALLBACK_DISPATCHES;

  async function submitInquiry(e) {
    e.preventDefault();
    setSubmitting(true);
    setInquiryStatus("");
    try {
      const res = await fetch("/api/portfolio/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inquiry),
      });
      const data = await res.json();
      if (!res.ok) {
        setInquiryStatus(data.error || "Could not send inquiry.");
      } else {
        setInquiryStatus("Inquiry received! Samuel will respond shortly.");
        setInquiry({ sender_name: "", sender_email: "", scope: "Advisory / Architecture", message: "" });
      }
    } catch (err) {
      setInquiryStatus(`Network error: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  }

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

  return (
    <div className="vira-page-pad" style={{ minHeight: "100vh", background: t.bg, color: t.text, transition: "background 200ms ease, color 200ms ease" }}>
      <ViraEffectLayer effectKey={initialConfig?.active_effect || "effect-none"} active={true} />
      <MobileTopHeader
        ownerName={initialProfile?.owner_name || "Samuel Adjetey Mensah"}
        current="portfolio"
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <ViraNavbar
        variant={initialConfig?.active_navbar || "nav-liquid-mercury-foil"}
        current="portfolio"
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main style={{ width: "100%", margin: 0, padding: 0, display: "grid", gap: "2.5rem", boxSizing: "border-box" }}>
        <EditorialBanner
          kicker="ENGINEER · EDUCATOR · BUILDER"
          headline={`${initialProfile?.owner_name || "Samuel Adjetey Mensah"} — Engineer, Educator & Builder`}
          abbreviation={initialProfile?.bio && !initialProfile.bio.includes("cryptographic") ? initialProfile.bio : "I build dependable software, mentor engineers, and craft tools that help people share real work."}
          bannerUrl={initialProfile?.resume_url?.match(/\.(png|jpe?g|webp)$/i) ? initialProfile.resume_url : ""}
          resumeUrl={initialProfile?.resume_url}
          onHireClick={() => setHireOpen((prev) => !prev)}
          theme={theme}
        />

        {hireOpen && (
          <section
            id="contact"
            style={{
              maxWidth: 1080,
              width: "calc(100% - 48px)",
              margin: "0 auto",
              background: t.surface,
              border: `1.5px solid ${t.gold}`,
              borderRadius: 20,
              padding: "1.5rem",
              display: "grid",
              gap: 14,
              boxSizing: "border-box",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <h2 style={{ margin: 0, fontSize: "1.2rem" }}>Hire / Work With Samuel</h2>
                <p style={{ margin: "4px 0 0", fontSize: "0.85rem", color: t.muted }}>
                  Send a message directly to VIRA System.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setHireOpen(false)}
                style={{ background: "none", border: "none", color: t.muted, fontSize: "1.1rem", cursor: "pointer" }}
              >
                ✕
              </button>
            </div>

            <form onSubmit={submitInquiry} style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
              <input
                required
                placeholder="Your Name"
                value={inquiry.sender_name}
                onChange={(e) => setInquiry({ ...inquiry, sender_name: e.target.value })}
                style={inputStyle}
              />
              <input
                required
                type="email"
                placeholder="Your Email"
                value={inquiry.sender_email}
                onChange={(e) => setInquiry({ ...inquiry, sender_email: e.target.value })}
                style={inputStyle}
              />
              <select
                value={inquiry.scope}
                onChange={(e) => setInquiry({ ...inquiry, scope: e.target.value })}
                style={inputStyle}
              >
                <option value="Advisory / Architecture">Advisory / Architecture</option>
                <option value="Full-Stack Engineering">Full-Stack Engineering</option>
                <option value="Speaking / Teaching">Speaking / Teaching</option>
              </select>
              <textarea
                required
                rows={3}
                placeholder="Tell Samuel about your project or timeline (min 10 chars)..."
                value={inquiry.message}
                onChange={(e) => setInquiry({ ...inquiry, message: e.target.value })}
                style={{ ...inputStyle, gridColumn: "1 / -1" }}
              />
              <div style={{ gridColumn: "1 / -1", display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
                <button
                  type="submit"
                  disabled={submitting}
                  className="vira-knob-btn"
                  style={{ padding: "10px 22px", borderRadius: 999, border: "none", fontWeight: 700, cursor: "pointer" }}
                >
                  {submitting ? "Sending..." : "Send Message →"}
                </button>
                {inquiryStatus && <span style={{ fontSize: "0.86rem", fontWeight: 600, color: t.gold }}>{inquiryStatus}</span>}
              </div>
            </form>
          </section>
        )}

        <ProjectCarousel projects={projects} theme={theme} />

        <ExperienceTimeline experiences={initialExperiences} theme={theme} />
        <PostFeed posts={posts} theme={theme} />

        <footer style={{ maxWidth: 1080, width: "100%", margin: "0 auto", padding: "0 24px 1.5rem", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, fontSize: "0.85rem", color: t.muted, boxSizing: "border-box" }}>
          <span>VIRA · Verified Identity of Résumé and Achievement</span>
          <div style={{ display: "flex", gap: 16 }}>
            <a href="/studio" style={{ color: t.text, textDecoration: "none", fontWeight: 700 }}>Portfolio Studio</a>
            <a href="/system" style={{ color: t.text, textDecoration: "none", fontWeight: 700 }}>VIRA System</a>
          </div>
        </footer>
      </main>

      <SculptedBottomNav
        items={["Home", "Work", "Feed", "Menu"]}
        activeItem={bottomTab}
        onSelect={setBottomTab}
        onOrbClick={toggleTheme}
        theme={theme}
      />
    </div>
  );
}
