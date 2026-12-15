import React, { useState } from "react";
import { Coins, ExternalLink, KeyRound, RefreshCw, ShieldAlert, ShieldCheck } from "lucide-react";

export default function LicenseCard({ license, onVerify }) {
  const [expanded, setExpanded] = useState(false);
  const [licenseKey, setLicenseKey] = useState("");
  const [authKey, setAuthKey] = useState("");
  const [tokenKey, setTokenKey] = useState("");
  const [vercelKey, setVercelKey] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  const handleVerify = async (useInputs = false) => {
    setBusy(true);
    setMsg("");
    try {
      const payload = useInputs
        ? {
            ...(licenseKey.trim() ? { licenseKey: licenseKey.trim() } : {}),
            ...(authKey.trim() ? { authKey: authKey.trim() } : {}),
            ...(tokenKey.trim() ? { tokenKey: tokenKey.trim() } : {}),
            ...(vercelKey.trim() ? { vercelKey: vercelKey.trim() } : {}),
            saveToEnv: true,
          }
        : {};
      const res = await onVerify(payload);
      setMsg(res?.message || (res?.ok ? "License Verified!" : "Verification failed."));
    } catch (e) {
      setMsg(e.message);
    } finally {
      setBusy(false);
    }
  };

  const cfg = license?.configuredKeys || {};

  return (
    <div className="glass-card prism-edge" style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 14,
              display: "grid",
              placeItems: "center",
              background: license?.verified
                ? "linear-gradient(135deg, #10b981, #059669)"
                : "linear-gradient(135deg, #f59e0b, #d97706)",
              color: "#fff",
            }}
          >
            {license?.verified ? <ShieldCheck size={22} /> : <KeyRound size={22} />}
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              <strong style={{ fontSize: 16 }}>License &amp; Credits Dashboard</strong>
              <span className={`prism-tag ${license?.verified ? "green" : "amber"}`}>
                {license?.statusText || "Not Verified"}
              </span>
              <span className="prism-tag blue">
                <Coins size={13} /> Credits: {license?.credits ?? 0}
              </span>
              {license?.plan && <span className="prism-tag purple">{license.plan}</span>}
            </div>
            <div style={{ fontSize: 12, marginTop: 3 }} className="prism-muted">
              Server: <code>{license?.serverUrl || "https://license-server-8k98-git-main-quantum-physics-065s-projects.vercel.app"}</code>
              {" • "}
              .env Keys: LIENCE_Key {cfg.hasLicenseKey ? `(${cfg.licenseKeyMasked})` : "(empty)"}, VERCEL_KEY {cfg.hasVercelKey ? "(set)" : "(empty)"}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button
            className="btn-prism-glass btn-prism-sm"
            disabled={busy}
            onClick={() => handleVerify(false)}
          >
            <RefreshCw size={13} />
            {busy ? "Verifying..." : "Verify from .env"}
          </button>
          <button
            className="btn-prism-primary"
            style={{ padding: "6px 14px", fontSize: 12.5 }}
            onClick={() => setExpanded((e) => !e)}
          >
            <KeyRound size={13} />
            {expanded ? "Hide Key Form" : "Enter License Keys"}
          </button>
          {license?.loginUrl && (
            <a
              href={license.loginUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-prism-glass btn-prism-sm"
              style={{ textDecoration: "none" }}
            >
              <ExternalLink size={13} /> Portal
            </a>
          )}
        </div>
      </div>

      {msg && (
        <div
          className="glass-subcard"
          style={{
            marginTop: 12,
            padding: "9px 12px",
            fontSize: 12.5,
            color: license?.verified ? "#10b981" : "#f59e0b",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          {license?.verified ? <ShieldCheck size={15} /> : <ShieldAlert size={15} />}
          <span>{msg}</span>
        </div>
      )}

      {expanded && (
        <div className="glass-subcard" style={{ marginTop: 14, padding: 16 }}>
          <div style={{ fontSize: 12.5, marginBottom: 10 }} className="prism-muted">
            Keys entered here are stored in <code>.env</code> and verified directly against your Vercel License Server.
          </div>
          <div className="prism-grid-2">
            <div>
              <label style={{ fontSize: 11.5, fontWeight: 700, display: "block", marginBottom: 4 }}>LIENCE_Key</label>
              <input
                className="prism-input"
                value={licenseKey}
                onChange={(e) => setLicenseKey(e.target.value)}
                placeholder={cfg.licenseKeyMasked || "Enter LIENCE_Key"}
              />
            </div>
            <div>
              <label style={{ fontSize: 11.5, fontWeight: 700, display: "block", marginBottom: 4 }}>AUTH_Key</label>
              <input
                className="prism-input"
                value={authKey}
                onChange={(e) => setAuthKey(e.target.value)}
                placeholder={cfg.authKeyMasked || "Enter AUTH_Key"}
              />
            </div>
            <div>
              <label style={{ fontSize: 11.5, fontWeight: 700, display: "block", marginBottom: 4 }}>TOKEN_KEY</label>
              <input
                className="prism-input"
                value={tokenKey}
                onChange={(e) => setTokenKey(e.target.value)}
                placeholder={cfg.tokenKeyMasked || "Enter TOKEN_KEY"}
              />
            </div>
            <div>
              <label style={{ fontSize: 11.5, fontWeight: 700, display: "block", marginBottom: 4 }}>VERCEL_KEY (Bypass Secret)</label>
              <input
                className="prism-input"
                value={vercelKey}
                onChange={(e) => setVercelKey(e.target.value)}
                placeholder={cfg.vercelKeyMasked || "Enter VERCEL_KEY"}
              />
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 12 }}>
            <button
              className="btn-prism-primary"
              disabled={busy}
              onClick={() => handleVerify(true)}
            >
              {busy ? "Syncing..." : "Save to .env & Verify Credits"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
