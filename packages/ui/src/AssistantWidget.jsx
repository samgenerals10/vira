"use client";

import { useState } from "react";
import { VIRA_THEMES } from "@vira/core";

/**
 * Floating VIRA AI Portfolio Assistant Widget (Phase 5).
 */
export function AssistantWidget({ ownerName = "Samuel", slug = "flagship", theme = "white" }) {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: `Ask me about ${ownerName}'s verified projects, career ledger, or credentials.`,
    },
  ]);
  const [busy, setBusy] = useState(false);
  const t = VIRA_THEMES[theme] || VIRA_THEMES.white;

  async function ask(e) {
    e.preventDefault();
    const q = question.trim();
    if (!q || busy) return;
    setMessages((prev) => [...prev, { role: "user", text: q }]);
    setQuestion("");
    setBusy(true);
    try {
      const res = await fetch("/api/ai/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, slug }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.answer || data.error || "Unable to answer right now." },
      ]);
    } catch (err) {
      setMessages((prev) => [...prev, { role: "assistant", text: `Error: ${err.message}` }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="vira-desktop-only" style={{ position: "fixed", right: 24, bottom: 24, zIndex: 45 }}>
      {open ? (
        <div
          style={{
            width: 340,
            background: t.bg,
            border: `1.5px solid #6D4AFF`,
            borderRadius: 20,
            boxShadow: "0 20px 50px rgba(15, 14, 23, 0.25)",
            overflow: "hidden",
            display: "grid",
          }}
        >
          <div style={{ padding: "12px 16px", background: "#0F0E17", color: "#FFFFFF", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: "0.84rem", fontWeight: 700 }}>
              <span style={{ color: "#10B981" }}>●</span> VIRA AI Assistant
            </div>
            <button type="button" onClick={() => setOpen(false)} style={{ background: "none", border: "none", color: "#FFFFFF", cursor: "pointer", fontSize: "1rem" }}>
              ✕
            </button>
          </div>

          <div style={{ padding: 14, maxHeight: 240, overflowY: "auto", display: "grid", gap: 8, background: t.surface }}>
            {messages.map((m, idx) => (
              <div
                key={idx}
                style={{
                  justifySelf: m.role === "user" ? "end" : "start",
                  maxWidth: "86%",
                  padding: "8px 12px",
                  borderRadius: 12,
                  fontSize: "0.82rem",
                  lineHeight: 1.45,
                  background: m.role === "user" ? "#6D4AFF" : t.bg,
                  color: m.role === "user" ? "#FFFFFF" : t.text,
                  border: m.role === "user" ? "none" : `1px solid ${t.border}`,
                }}
              >
                {m.text}
              </div>
            ))}
          </div>

          <form onSubmit={ask} style={{ display: "flex", gap: 6, padding: 10, borderTop: `1px solid ${t.border}`, background: t.bg }}>
            <input
              placeholder="Ask about projects or credentials..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              style={{ flex: 1, padding: "8px 10px", borderRadius: 999, border: `1px solid ${t.border}`, background: t.surface, color: t.text, fontSize: "0.8rem" }}
            />
            <button type="submit" disabled={busy} className="vira-knob-btn" style={{ padding: "8px 14px", borderRadius: 999, border: "none", fontSize: "0.78rem", fontWeight: 700, cursor: "pointer" }}>
              {busy ? "..." : "Ask"}
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="vira-knob-btn"
          style={{ padding: "11px 18px", borderRadius: 999, border: "none", fontWeight: 700, fontSize: "0.84rem", cursor: "pointer" }}
        >
          ✦ Ask VIRA AI
        </button>
      )}
    </div>
  );
}
