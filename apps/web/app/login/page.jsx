"use client";

import { useState, useEffect, useRef } from "react";
import { createClient } from "../../lib/supabase/client";

export default function LoginPage() {
  const supabaseRef = useRef(null);
  function getSupabase() {
    if (!supabaseRef.current) {
      supabaseRef.current = createClient();
    }
    return supabaseRef.current;
  }
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("signin");
  const [status, setStatus] = useState("");
  const [user, setUser] = useState(null);
  const [aal, setAal] = useState("aal1");
  const [mfaQr, setMfaQr] = useState(null);
  const [factorId, setFactorId] = useState(null);
  const [totpCode, setTotpCode] = useState("");

  async function refreshSession() {
    const supabase = getSupabase();
    const { data: { user: u } } = await supabase.auth.getUser();
    setUser(u || null);
    if (u) {
      const { data: aalData } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
      setAal(aalData?.currentLevel || "aal1");
      const { data: factors } = await supabase.auth.mfa.listFactors();
      const verified = factors?.totp?.find((f) => f.status === "verified");
      if (verified) setFactorId(verified.id);
    }
  }

  useEffect(() => {
    refreshSession();
  }, []);

  async function handleAuth(e) {
    e.preventDefault();
    const supabase = getSupabase();
    setStatus("Authenticating...");
    const res =
      mode === "signin"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });

    if (res.error) {
      setStatus(res.error.message);
      return;
    }
    setStatus(mode === "signin" ? "Signed in." : "Account created. Check email if confirmation is enabled.");
    await refreshSession();
  }

  async function handleEnrollMfa() {
    const supabase = getSupabase();
    setStatus("Generating TOTP MFA QR...");
    const { data: existing } = await supabase.auth.mfa.listFactors();
    const unverified = existing?.totp?.filter((f) => f.status !== "verified") || [];
    for (const f of unverified) {
      await supabase.auth.mfa.unenroll({ factorId: f.id });
    }
    const { data, error } = await supabase.auth.mfa.enroll({
      factorType: "totp",
      friendlyName: "VIRA Founder TOTP",
    });
    if (error) {
      setStatus(error.message);
      return;
    }
    setFactorId(data.id);
    setMfaQr(data.totp.qr_code);
    setStatus("Scan the QR code in your authenticator app and enter the 6-digit code below.");
  }

  async function handleVerifyMfa(e) {
    e.preventDefault();
    const supabase = getSupabase();
    if (!factorId) return setStatus("No TOTP factor found. Enrol MFA first.");
    setStatus("Verifying MFA...");
    const { data: challenge, error: chErr } = await supabase.auth.mfa.challenge({ factorId });
    if (chErr) return setStatus(chErr.message);

    const { error: verErr } = await supabase.auth.mfa.verify({
      factorId,
      challengeId: challenge.id,
      code: totpCode.trim(),
    });
    if (verErr) return setStatus(verErr.message);

    setMfaQr(null);
    setTotpCode("");
    setStatus("MFA verified (aal2). You can now open /erp.");
    await refreshSession();
  }

  async function handleSignOut() {
    const supabase = getSupabase();
    await supabase.auth.signOut();
    setUser(null);
    setAal("aal1");
    setFactorId(null);
    setMfaQr(null);
    setStatus("Signed out.");
  }

  const cardStyle = {
    width: "100%",
    maxWidth: 460,
    background: "#171717",
    border: "1px solid #2E2E2E",
    borderRadius: 12,
    padding: "2rem",
  };
  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    marginTop: 6,
    marginBottom: 14,
    background: "#0A0A0A",
    color: "#F5F3EF",
    border: "1px solid #333",
    borderRadius: 8,
    boxSizing: "border-box",
  };
  const btnStyle = {
    width: "100%",
    padding: "11px 16px",
    background: "#C5A46D",
    color: "#0A0A0A",
    fontWeight: 700,
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
  };

  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "2rem" }}>
      <div style={cardStyle}>
        <p style={{ color: "#C5A46D", letterSpacing: "0.16em", fontSize: "0.8rem", margin: 0 }}>
          VIRA · IDENTITY &amp; MFA
        </p>
        <h1 style={{ margin: "0.4rem 0 1.2rem", fontSize: "1.6rem" }}>
          {user ? "Session & MFA Verification" : mode === "signin" ? "Sign In" : "Create Account"}
        </h1>

        {!user ? (
          <form onSubmit={handleAuth}>
            <label style={{ fontSize: "0.85rem", color: "#858585" }}>
              Email
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />
            </label>
            <label style={{ fontSize: "0.85rem", color: "#858585" }}>
              Password
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} style={inputStyle} />
            </label>
            <button type="submit" style={btnStyle}>
              {mode === "signin" ? "Sign In" : "Sign Up"}
            </button>
            <button
              type="button"
              onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
              style={{ ...btnStyle, background: "transparent", color: "#C5A46D", marginTop: 10, border: "1px solid #333" }}
            >
              {mode === "signin" ? "Need an account? Sign Up" : "Already registered? Sign In"}
            </button>
          </form>
        ) : (
          <div>
            <p style={{ fontSize: "0.9rem", color: "#858585" }}>
              Signed in as <strong style={{ color: "#F5F3EF" }}>{user.email}</strong>
              <br />
              Assurance Level: <strong style={{ color: aal === "aal2" ? "#C5A46D" : "#F5F3EF" }}>{aal}</strong>
            </p>

            {aal !== "aal2" && (
              <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid #2E2E2E" }}>
                {!factorId && (
                  <button type="button" onClick={handleEnrollMfa} style={btnStyle}>
                    Enrol TOTP MFA (Required for /erp)
                  </button>
                )}
                {mfaQr && (
                  <div style={{ textAlign: "center", margin: "14px 0" }}>
                    <img src={mfaQr} alt="TOTP MFA QR Code" style={{ background: "#FFF", padding: 8, borderRadius: 8 }} />
                  </div>
                )}
                {factorId && (
                  <form onSubmit={handleVerifyMfa} style={{ marginTop: 12 }}>
                    <label style={{ fontSize: "0.85rem", color: "#858585" }}>
                      6-Digit Authenticator Code
                      <input
                        type="text"
                        required
                        placeholder="123456"
                        value={totpCode}
                        onChange={(e) => setTotpCode(e.target.value)}
                        style={inputStyle}
                      />
                    </label>
                    <button type="submit" style={btnStyle}>Verify MFA (Upgrade to aal2)</button>
                  </form>
                )}
              </div>
            )}

            <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
              <a
                href="/system"
                style={{ ...btnStyle, textAlign: "center", textDecoration: "none", display: "block" }}
              >
                Open System
              </a>
              <button
                type="button"
                onClick={handleSignOut}
                style={{ ...btnStyle, background: "transparent", color: "#F5F3EF", border: "1px solid #333" }}
              >
                Sign Out
              </button>
            </div>
          </div>
        )}

        {status && (
          <p style={{ marginTop: 16, fontSize: "0.85rem", color: "#C5A46D" }}>{status}</p>
        )}
      </div>
    </main>
  );
}
