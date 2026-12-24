import React, { useMemo, useState } from "react";
import { Award, Coins, Crown, ExternalLink, KeyRound, RefreshCw, ShieldAlert, ShieldCheck, Sparkles } from "lucide-react";

export default function LicenseCard({ license, history = [], onVerify }) {
  const [expanded, setExpanded] = useState(false);
  const [licenseKey, setLicenseKey] = useState("");
  const [authKey, setAuthKey] = useState("");
  const [tokenKey, setTokenKey] = useState("");
  const [vercelKey, setVercelKey] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  const meritStatus = useMemo(() => {
    const submitted = (history || []).filter((a) => a.status === "submitted" && a.scoreSummary);
    let bestAcc = 0;
    let bestMarks = 0;
    let bestTitle = "";
    for (const a of submitted) {
      const acc = Number(a.scoreSummary.accuracyPct || 0);
      const marks = Number(a.scoreSummary.netMarks || 0);
      if (acc > bestAcc || marks > bestMarks) {
        bestAcc = Math.max(bestAcc, acc);
        bestMarks = Math.max(bestMarks, marks);
        bestTitle = a.title || a.paperId || "GATE Mock Exam";
      }
    }
    const unlocked = bestAcc >= 60 || bestMarks >= 50;
    return { unlocked, bestAcc, bestMarks, bestTitle, attemptsCount: submitted.length };
  }, [history]);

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
    <div className="glass-card prism-edge" style={{ padding: "14px 20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 12,
              display: "grid",
              placeItems: "center",
              background: license?.verified
                ? "linear-gradient(135deg, #10b981, #059669)"
                : "linear-gradient(135deg, #f59e0b, #d97706)",
              color: "#fff",
            }}
          >
            {license?.verified ? <ShieldCheck size={18} /> : <KeyRound size={18} />}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <strong style={{ fontSize: 14.5 }}>License &amp; Credits</strong>
            <span className={`prism-tag ${license?.verified ? "green" : "amber"}`}>
              {license?.statusText || "Not Verified"}
            </span>
            <span className="prism-tag blue">
              <Coins size={13} /> {license?.credits ?? 0} Credits
            </span>
            {license?.plan && <span className="prism-tag purple">{license.plan}</span>}
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button
            className="btn-prism-glass btn-prism-sm"
            disabled={busy}
            onClick={() => handleVerify(false)}
          >
            <RefreshCw size={13} />
            {busy ? "Verifying..." : "Verify"}
          </button>
          <button
            className="btn-prism-primary"
            style={{ padding: "6px 14px", fontSize: 12 }}
            onClick={() => setExpanded((e) => !e)}
          >
            <KeyRound size={13} />
            {expanded ? "Close Keys" : "License Keys"}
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
          className="glass-subcard prism-page-enter"
          style={{
            marginTop: 10,
            padding: "8px 12px",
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

      {/* Merit-Unlocked Premium Scholar Card */}
      <div
        className="glass-subcard"
        style={{
          marginTop: 12,
          padding: "12px 16px",
          background: meritStatus.unlocked
            ? "linear-gradient(135deg, rgba(245, 158, 11, 0.22), rgba(99, 102, 241, 0.24), rgba(16, 185, 129, 0.18))"
            : "rgba(148, 163, 184, 0.08)",
          border: meritStatus.unlocked
            ? "1px solid rgba(250, 204, 21, 0.55)"
            : "1px dashed rgba(148, 163, 184, 0.32)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              display: "grid",
              placeItems: "center",
              background: meritStatus.unlocked
                ? "linear-gradient(135deg, #facc15, #f97316)"
                : "rgba(148, 163, 184, 0.2)",
              color: meritStatus.unlocked ? "#0f172a" : "inherit",
            }}
          >
            {meritStatus.unlocked ? <Crown size={18} /> : <Award size={18} />}
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 13.5, display: "flex", alignItems: "center", gap: 6 }}>
              {meritStatus.unlocked ? "MERIT SCHOLAR PREMIUM CARD UNLOCKED" : "Merit Scholar Premium Card (Locked)"}
              {meritStatus.unlocked && (
                <span className="prism-tag amber" style={{ fontSize: 10.5, padding: "2px 7px" }}>
                  <Sparkles size={10} /> VIP Scholar
                </span>
              )}
            </div>
            <div style={{ fontSize: 11.5 }} className="prism-muted">
              {meritStatus.unlocked
                ? `Unlocked via ${meritStatus.bestTitle} • Best: ${meritStatus.bestAcc.toFixed(1)}% Acc / ${meritStatus.bestMarks.toFixed(1)} Marks`
                : "Score ≥ 60% accuracy or ≥ 50 marks in any Exam to unlock your Merit Scholar Premium Card."}
            </div>
          </div>
        </div>
        <span className={`prism-tag ${meritStatus.unlocked ? "green" : "blue"}`} style={{ fontSize: 11.5 }}>
          {meritStatus.unlocked ? "Premium Perks Active" : `Best: ${meritStatus.bestAcc.toFixed(0)}%`}
        </span>
      </div>

      {expanded && (
        <div className="glass-subcard prism-page-enter" style={{ marginTop: 12, padding: 16 }}>
          <div style={{ fontSize: 12, marginBottom: 10 }} className="prism-muted">
            Server: <code>{license?.serverUrl || "https://license-server-8k98-git-main-quantum-physics-065s-projects.vercel.app"}</code>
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
