import React, { useEffect, useRef, useState } from "react";
import {
  CalendarDays,
  ChevronDown,
  Coins,
  Crown,
  Globe,
  Moon,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  User,
} from "lucide-react";

const PROFILE_LANGUAGES = [
  "English",
  "Hindi",
  "Gujarati",
  "Tamil",
  "Telugu",
  "Marathi",
  "Bengali",
  "Kannada",
];

export default function UserProfileMenu({
  candidateName = "John Smith",
  activeField = "CS",
  language = "English",
  onChangeLanguage,
  theme = "light",
  onToggleTheme,
  license,
  onOpenSettings,
  onOpenCalendar,
  onOpenSubscription,
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const initials = String(candidateName || "JS")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("") || "U";

  const isPaid = Boolean(license?.verified);

  return (
    <div ref={rootRef} className="profile-menu-wrap">
      <button
        type="button"
        className={`profile-trigger-btn ${open ? "open" : ""}`}
        onClick={() => setOpen((o) => !o)}
        title="Account, Credits, Theme & Settings"
      >
        <span className="profile-avatar">{initials}</span>
        <span className={`profile-plan-dot ${isPaid ? "pro" : "free"}`} />
        <ChevronDown
          size={13}
          style={{
            transition: "transform 0.2s ease",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}
        />
      </button>

      {open && (
        <div className="profile-dropdown glass-card prism-edge prism-page-enter">
          {/* Identity & Current Plan */}
          <div className="profile-dropdown-header">
            <div className="profile-avatar profile-avatar-lg">{initials}</div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 14, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {candidateName || "Candidate"}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 3, flexWrap: "wrap" }}>
                <span className={`prism-tag ${isPaid ? "green" : "amber"}`} style={{ padding: "2px 8px", fontSize: 11 }}>
                  {isPaid ? <Crown size={11} /> : <Sparkles size={11} />}
                  {isPaid ? "Pro Verified" : "Free Plan"}
                </span>
                <span className="prism-tag blue" style={{ padding: "2px 8px", fontSize: 11 }}>
                  {activeField}
                </span>
              </div>
            </div>
          </div>

          <div className="profile-dropdown-divider" />

          {/* Credits Summary */}
          <button
            type="button"
            className="profile-menu-item"
            onClick={() => {
              setOpen(false);
              onOpenSubscription?.();
            }}
          >
            <span className="profile-menu-icon blue">
              <Coins size={15} />
            </span>
            <span style={{ flex: 1, textAlign: "left" }}>
              <span style={{ display: "block", fontWeight: 600, fontSize: 13 }}>Credits &amp; Subscription</span>
              <span style={{ display: "block", fontSize: 11.5 }} className="prism-muted">
                {license?.credits ?? 0} Credits • {isPaid ? "All Pro features active" : "Upgrade with License Key"}
              </span>
            </span>
            <span className={`prism-tag ${isPaid ? "green" : "blue"}`} style={{ fontSize: 11, padding: "2px 8px" }}>
              {license?.credits ?? 0} Cr
            </span>
          </button>

          {/* Theme Switcher */}
          <button
            type="button"
            className="profile-menu-item"
            onClick={() => onToggleTheme?.()}
          >
            <span className="profile-menu-icon purple">
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </span>
            <span style={{ flex: 1, textAlign: "left" }}>
              <span style={{ display: "block", fontWeight: 600, fontSize: 13 }}>
                Appearance: {theme === "dark" ? "Dark Prism" : "Light Prism"}
              </span>
              <span style={{ display: "block", fontSize: 11.5 }} className="prism-muted">
                Switch to {theme === "dark" ? "Light" : "Dark"} glass theme
              </span>
            </span>
            <span className={`profile-switch ${theme === "dark" ? "on" : ""}`}>
              <span className="profile-switch-thumb" />
            </span>
          </button>

          {/* Language Selection (saved permanently to DB) */}
          <div className="profile-menu-item" style={{ cursor: "default" }}>
            <span className="profile-menu-icon blue">
              <Globe size={15} />
            </span>
            <span style={{ flex: 1, textAlign: "left" }}>
              <span style={{ display: "block", fontWeight: 600, fontSize: 13 }}>Language</span>
              <span style={{ display: "block", fontSize: 11.5 }} className="prism-muted">
                Saved to profile
              </span>
            </span>
            <select
              className="prism-input"
              style={{ width: 112, padding: "4px 8px", fontSize: 12 }}
              value={language}
              onChange={(e) => onChangeLanguage?.(e.target.value)}
            >
              {PROFILE_LANGUAGES.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>

          {/* Content & Study Settings */}
          <button
            type="button"
            className="profile-menu-item"
            onClick={() => {
              setOpen(false);
              onOpenSettings?.();
            }}
          >
            <span className="profile-menu-icon teal">
              <Settings size={15} />
            </span>
            <span style={{ flex: 1, textAlign: "left" }}>
              <span style={{ display: "block", fontWeight: 600, fontSize: 13 }}>Content &amp; Study Settings</span>
              <span style={{ display: "block", fontSize: 11.5 }} className="prism-muted">
                Syllabus gate, mock size, target score
              </span>
            </span>
          </button>

          {/* Calendar & Session History */}
          <button
            type="button"
            className="profile-menu-item"
            onClick={() => {
              setOpen(false);
              onOpenCalendar?.();
            }}
          >
            <span className="profile-menu-icon green">
              <CalendarDays size={15} />
            </span>
            <span style={{ flex: 1, textAlign: "left" }}>
              <span style={{ display: "block", fontWeight: 600, fontSize: 13 }}>Study Clock &amp; Calendar</span>
              <span style={{ display: "block", fontSize: 11.5 }} className="prism-muted">
                View daily logged study sessions
              </span>
            </span>
          </button>

          <div className="profile-dropdown-divider" />

          <div style={{ padding: "6px 10px 2px", fontSize: 11, display: "flex", alignItems: "center", gap: 6 }} className="prism-muted">
            <ShieldCheck size={13} color="#10b981" />
            <span>Backend session sync &amp; Vercel licensing active</span>
          </div>
        </div>
      )}
    </div>
  );
}
