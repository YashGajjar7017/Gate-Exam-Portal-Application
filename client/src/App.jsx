import React, { useEffect, useRef, useState } from "react";
import {
  Activity,
  Brain,
  CalendarDays,
  Clock,
  Cpu,
  FileText,
  Home,
  MemoryStick,
  MonitorPlay,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { api } from "./api";
import HomePage from "./components/HomePage";
import SyllabusView from "./components/SyllabusView";
import PapersArchiveView from "./components/PapersArchiveView";
import MLLabView from "./components/MLLabView";
import VaultAndBlitzView from "./components/VaultAndBlitzView";
import StudyCalendarView from "./components/StudyCalendarView";
import ExamCenterView from "./components/ExamCenterView";
import FieldDropdown from "./components/FieldDropdown";
import ContentSettingsModal from "./components/ContentSettingsModal";
import OnboardingModal from "./components/OnboardingModal";
import UserProfileMenu from "./components/UserProfileMenu";
import "./styles/glassPrism.css";

function formatShortClock(sec) {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

export default function App() {
  const [tab, setTab] = useState("home"); // home | syllabus | papers | ml | vault | calendar
  const [theme, setTheme] = useState(() => localStorage.getItem("gate_theme") || "light");
  const [activeField, setActiveField] = useState(() => localStorage.getItem("gate_field") || "CS");
  const [fieldsList, setFieldsList] = useState([]);
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("gate_bookmarks") || "[]");
    } catch {
      return [];
    }
  });
  const [health, setHealth] = useState(null);
  const [syllabus, setSyllabus] = useState(null);
  const [papers, setPapers] = useState([]);
  const [mlMetrics, setMlMetrics] = useState(null);
  const [progress, setProgress] = useState({
    candidateName: "John Smith",
    selectedField: "CS",
    completedSteps: [],
    completedTopics: [],
  });
  const [history, setHistory] = useState([]);
  const [license, setLicense] = useState(null);
  const [verificationReport, setVerificationReport] = useState(null);
  const [activeAttempt, setActiveAttempt] = useState(null);
  const [loadingExam, setLoadingExam] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [progressLoaded, setProgressLoaded] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Study Session Clock & Calendar state
  const [sessionId, setSessionId] = useState(null);
  const [sessionStartTime, setSessionStartTime] = useState(() => new Date());
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [calendarData, setCalendarData] = useState({ days: [], recentSessions: [] });
  const [sysMetrics, setSysMetrics] = useState(null);
  const [showSystemStatus, setShowSystemStatus] = useState(false);
  const [optimizingMem, setOptimizingMem] = useState(false);
  const sessionIdRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("gate_theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("gate_bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem("gate_field", activeField);
  }, [activeField]);

  const loadFieldData = async (fieldCode) => {
    try {
      const [h, syl, p, hist, prog, flds, lic, ver] = await Promise.all([
        api.getHealth(fieldCode),
        api.getSyllabus(fieldCode),
        api.getPapers(fieldCode),
        api.getExamHistory(fieldCode),
        api.getProgress(),
        api.getFields(),
        api.getLicenseStatus().catch(() => ({})),
        api.getVerificationReport().catch(() => ({})),
      ]);
      setHealth(h);
      setSyllabus(syl);
      setPapers(p.papers || []);
      setHistory(hist.attempts || []);
      if (prog.progress) setProgress(prog.progress);
      setProgressLoaded(true);
      if (flds.fields) setFieldsList(flds.fields);
      if (lic.license) setLicense(lic.license);
      if (ver.report) setVerificationReport(ver.report);
      api.getMlMetrics(fieldCode).then(setMlMetrics).catch(() => {});
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  useEffect(() => {
    loadFieldData(activeField);
  }, [activeField]);

  // Sync Live App Study Clock Session from backend (persists durably in backend every 5s + on close)
  useEffect(() => {
    let mounted = true;
    api
      .startStudySession(activeField)
      .then((res) => {
        if (!mounted) return;
        const sid = res.session?.sessionId;
        const started = new Date(res.session?.startedAt || Date.now());
        sessionIdRef.current = sid;
        setSessionId(sid);
        setSessionStartTime(started);
        setElapsedSeconds(Math.max(0, Math.round((Date.now() - started.getTime()) / 1000)));
        api.getStudyCalendar().then(setCalendarData).catch(() => {});
      })
      .catch(() => {});

    const tick = setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);

    const handleUnload = () => {
      if (sessionIdRef.current && navigator.sendBeacon) {
        const blob = new Blob(
          [JSON.stringify({ sessionId: sessionIdRef.current })],
          { type: "application/json" }
        );
        navigator.sendBeacon("/api/sessions/end", blob);
      }
    };
    window.addEventListener("beforeunload", handleUnload);

    return () => {
      mounted = false;
      clearInterval(tick);
      window.removeEventListener("beforeunload", handleUnload);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!sessionId) return;
    const hb = setInterval(() => {
      api.heartbeatStudySession(sessionId, activeField).catch(() => {});
    }, 15000);
    return () => clearInterval(hb);
  }, [sessionId, activeField]);

  // Poll live App RAM & CPU usage every 2.5s
  useEffect(() => {
    let alive = true;
    const pollMetrics = async () => {
      try {
        const [srv, elec] = await Promise.all([
          api.getSystemMetrics().catch(() => null),
          window.electronAPI?.getSystemMetrics ? window.electronAPI.getSystemMetrics().catch(() => null) : Promise.resolve(null),
        ]);
        if (!alive || !srv) return;
        const browserHeapMb =
          typeof performance !== "undefined" && performance.memory
            ? Math.round((performance.memory.usedJSHeapSize / (1024 * 1024)) * 10) / 10
            : 0;
        const totalRamMb = Math.round(((srv.appRamMb || 0) + (elec?.electronRamMb || 0) + (elec ? 0 : browserHeapMb)) * 10) / 10;
        const totalCpuPct = Math.min(100, Math.round(((srv.appCpuPct || 0) + (elec?.electronCpuPct || 0)) * 10) / 10);
        const ramPct = srv.systemRamTotalMb > 0 ? Math.min(100, Math.round((totalRamMb / srv.systemRamTotalMb) * 1000) / 10) : 0;
        setSysMetrics({
          ramMb: totalRamMb,
          ramPct,
          cpuPct: totalCpuPct,
          heapMb: srv.heapUsedMb || 0,
          cores: srv.cpuCores || 1,
          isElectron: Boolean(elec),
        });
      } catch {
        // ignore transient errors
      }
    };
    pollMetrics();
    const id = setInterval(pollMetrics, 2500);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);

  const refreshCalendar = () => {
    if (sessionId) {
      api
        .heartbeatStudySession(sessionId, activeField)
        .then(() => api.getStudyCalendar().then(setCalendarData))
        .catch(() => api.getStudyCalendar().then(setCalendarData).catch(() => {}));
    } else {
      api.getStudyCalendar().then(setCalendarData).catch(() => {});
    }
  };

  const handleFieldChange = async (newField) => {
    setActiveField(newField);
    setErrorMsg("");
    await api.saveProgress({ selectedField: newField }).catch(() => {});
  };

  const handleToggleStep = async (stepId) => {
    const prev = progress.completedSteps || [];
    const next = prev.includes(stepId)
      ? prev.filter((id) => id !== stepId)
      : [...prev, stepId];
    setProgress((p) => ({ ...p, completedSteps: next }));
    await api.saveProgress({ completedSteps: next }).catch(() => {});
  };

  const handleToggleTopic = async (code) => {
    const prev = progress.completedTopics || [];
    const next = prev.includes(code)
      ? prev.filter((c) => c !== code)
      : [...prev, code];
    setProgress((p) => ({ ...p, completedTopics: next }));
    await api.saveProgress({ completedTopics: next }).catch(() => {});
  };

  const handleUpdateName = async (candidateName) => {
    setProgress((p) => ({ ...p, candidateName }));
    await api.saveProgress({ candidateName }).catch(() => {});
  };

  const handleSaveContentSettings = async (payload) => {
    const res = await api.saveProgress(payload);
    if (res.progress) setProgress(res.progress);
  };

  const handleVerifyLicense = async (payload) => {
    const res = await api.verifyLicense(payload);
    const st = await api.getLicenseStatus();
    if (st.license) setLicense(st.license);
    return res;
  };

  const handleToggleBookmark = (q) => {
    setBookmarks((prev) =>
      prev.some((b) => b.qid === q.qid)
        ? prev.filter((b) => b.qid !== q.qid)
        : [q, ...prev]
    );
  };

  const handleStartExam = async (config) => {
    setLoadingExam(true);
    setErrorMsg("");
    try {
      const { attempt } = await api.startExam({
        field: activeField,
        ...config,
        candidateName: progress?.candidateName || "John Smith",
      });
      setActiveAttempt(attempt);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoadingExam(false);
    }
  };

  const handleNavigate = async (nextTab, payload) => {
    if (nextTab === "resume-attempt" && payload) {
      setLoadingExam(true);
      try {
        const { attempt } = await api.getExamAttempt(payload);
        setActiveAttempt(attempt);
      } catch (err) {
        setErrorMsg(err.message);
      } finally {
        setLoadingExam(false);
      }
      return;
    }
    setTab(nextTab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeFieldName =
    fieldsList.find((f) => f.field === activeField)?.fieldName ||
    syllabus?.fieldName ||
    activeField;

  // When inside GATE Paper Exam Center: NO app static bar is shown — pure authentic exam screen
  if (activeAttempt) {
    return (
      <ExamCenterView
        initialAttempt={activeAttempt}
        onExitToStudio={() => {
          setActiveAttempt(null);
          loadFieldData(activeField);
        }}
      />
    );
  }

  return (
    <div className="prism-shell">
      <div className="prism-orb prism-orb-1" />
      <div className="prism-orb prism-orb-2" />

      {/* Fixed Static App Bar (ONLY in App Studio, never inside GATE Exam Center) */}
      <header className="prism-static-bar no-print">
        <div className="prism-brand">
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginRight: 4 }}>
            <div
              className="prism-brand-badge"
              style={{
                background: "linear-gradient(135deg, #0ea5e9, #6366f1, #a855f7)",
                boxShadow: "0 4px 14px rgba(99, 102, 241, 0.4)",
              }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
                <path d="M12 22V12" />
                <path d="m22 8.5-10 3.5-10-3.5" />
              </svg>
            </div>
            <div style={{ lineHeight: 1.05 }}>
              <div style={{ fontWeight: 900, fontSize: 13.5, letterSpacing: "-0.02em" }}>
                Apex<span style={{ color: "#38bdf8" }}>Gate</span>
              </div>
              <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: "0.08em", opacity: 0.68 }}>
                NEXUS • 2027
              </div>
            </div>
          </div>
          <FieldDropdown
            activeField={activeField}
            fieldsList={fieldsList}
            onSelect={handleFieldChange}
          />
        </div>

        <nav className="prism-nav-pills">
          <button className={`prism-pill ${tab === "home" ? "active" : ""}`} onClick={() => setTab("home")}>
            <Home size={13} /> Home
          </button>
          <button className={`prism-pill ${tab === "syllabus" ? "active" : ""}`} onClick={() => setTab("syllabus")}>
            <ShieldCheck size={13} /> Syllabus
          </button>
          <button className={`prism-pill ${tab === "papers" ? "active" : ""}`} onClick={() => setTab("papers")}>
            <FileText size={13} /> Papers &amp; Solve
          </button>
          <button className={`prism-pill ${tab === "ml" ? "active" : ""}`} onClick={() => setTab("ml")}>
            <Brain size={13} /> ML &amp; Rank
          </button>
          <button className={`prism-pill ${tab === "vault" ? "active" : ""}`} onClick={() => setTab("vault")}>
            <Zap size={13} /> Vault
          </button>
          <button className={`prism-pill ${tab === "calendar" ? "active" : ""}`} onClick={() => setTab("calendar")}>
            <CalendarDays size={13} /> Calendar
          </button>
        </nav>

        <div className="prism-bar-actions">
          <button
            className="prism-tag blue"
            style={{ cursor: "pointer", fontFamily: "monospace", padding: "6px 10px" }}
            onClick={() => setTab("calendar")}
            title={`Session started at ${sessionStartTime.toLocaleTimeString()} — Click to open Study Calendar`}
          >
            <span className="prism-live-dot" />
            <Clock size={13} />
            {formatShortClock(elapsedSeconds)}
          </button>

          <button
            className="btn-prism-primary"
            style={{ padding: "8px 14px", fontSize: 12.5 }}
            disabled={loadingExam}
            onClick={() => handleStartExam({ field: activeField, mode: "ml-mock-2027" })}
          >
            <MonitorPlay size={14} />
            {loadingExam ? "Launching..." : "Exam Center"}
          </button>

          <UserProfileMenu
            candidateName={progress?.candidateName || "John Smith"}
            activeField={activeField}
            language={progress?.language || "English"}
            onChangeLanguage={async (lang) => {
              setProgress((p) => ({ ...p, language: lang }));
              await api.saveProgress({ language: lang }).catch(() => {});
            }}
            theme={theme}
            onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
            license={license}
            onOpenSettings={() => setShowSettings(true)}
            onOpenCalendar={() => setTab("calendar")}
            onOpenSubscription={() => {
              setTab("home");
              setTimeout(() => {
                document.getElementById("subscription-panel")?.scrollIntoView({ behavior: "smooth", block: "center" });
              }, 120);
            }}
          />
        </div>
      </header>

      <main className="prism-container">
        {errorMsg && (
          <div
            className="glass-card"
            style={{
              padding: "12px 18px",
              marginBottom: 18,
              borderColor: "rgba(239,68,68,0.45)",
              color: "#ef4444",
              fontWeight: 600,
            }}
          >
            {errorMsg}
          </div>
        )}

        <div key={tab} className="prism-page-enter">
          {tab === "home" && (
            <HomePage
              activeField={activeField}
              fieldName={activeFieldName}
              health={health}
              syllabus={syllabus}
              mlMetrics={mlMetrics}
              license={license}
              onVerifyLicense={handleVerifyLicense}
              verificationReport={verificationReport}
              progress={progress}
              history={history}
              onToggleStep={handleToggleStep}
              onToggleTopic={handleToggleTopic}
              onUpdateName={handleUpdateName}
              onStartExam={handleStartExam}
              onNavigate={handleNavigate}
              loadingExam={loadingExam}
            />
          )}

          {tab === "syllabus" && (
            <SyllabusView
              activeField={activeField}
              fieldName={activeFieldName}
              syllabus={syllabus}
              onStartExam={handleStartExam}
              loadingExam={loadingExam}
            />
          )}

          {tab === "papers" && (
            <PapersArchiveView
              field={activeField}
              fieldName={activeFieldName}
              papers={papers}
              contentSettings={progress?.contentSettings}
              bookmarks={bookmarks}
              onToggleBookmark={handleToggleBookmark}
              onStartExam={handleStartExam}
              loadingExam={loadingExam}
            />
          )}

          {tab === "ml" && (
            <MLLabView
              activeField={activeField}
              fieldName={activeFieldName}
              mlMetrics={mlMetrics}
              verificationReport={verificationReport}
              onRetrained={() => loadFieldData(activeField)}
            />
          )}

          {tab === "vault" && (
            <VaultAndBlitzView
              bookmarks={bookmarks}
              onRemoveBookmark={(qid) =>
                setBookmarks((prev) => prev.filter((b) => b.qid !== qid))
              }
              onClearBookmarks={() => setBookmarks([])}
            />
          )}

          {tab === "calendar" && (
            <StudyCalendarView
              calendarData={calendarData}
              sessionStartTime={sessionStartTime}
              elapsedSeconds={elapsedSeconds}
              activeField={activeField}
              onRefresh={refreshCalendar}
            />
          )}
        </div>
      </main>

      {showSettings && (
        <ContentSettingsModal
          progress={progress}
          onSave={handleSaveContentSettings}
          onClose={() => setShowSettings(false)}
        />
      )}

      {progressLoaded && progress && progress.onboardingCompleted === false && (
        <OnboardingModal
          initialName={progress.candidateName}
          initialField={progress.selectedField || activeField}
          initialLanguage={progress.language || "English"}
          initialGoal={progress.targetGoal}
          fieldsList={fieldsList}
          onComplete={async (payload) => {
            const res = await api.saveProgress(payload);
            if (res?.progress) setProgress(res.progress);
            if (payload.selectedField && payload.selectedField !== activeField) {
              setActiveField(payload.selectedField);
            }
          }}
        />
      )}

      {/* System Status Popover Panel */}
      {showSystemStatus && (
        <div className="system-status-popover glass-card" role="dialog" aria-label="System Status Details">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7, fontWeight: 700, fontSize: 13 }}>
              <span className="telemetry-dot" />
              System Status &amp; Memory
            </div>
            <button
              type="button"
              className="btn-prism-glass btn-prism-sm"
              style={{ padding: "3px 10px", fontSize: 11 }}
              disabled={optimizingMem}
              onClick={async () => {
                setOptimizingMem(true);
                try {
                  await api.optimizeSystemMemory();
                  const srv = await api.getSystemMetrics();
                  if (srv) {
                    setSysMetrics((prev) => ({
                      ...(prev || {}),
                      ramMb: srv.appRamMb,
                      heapMb: srv.heapUsedMb,
                      cpuPct: srv.appCpuPct,
                    }));
                  }
                } finally {
                  setOptimizingMem(false);
                }
              }}
            >
              {optimizingMem ? "Optimizing..." : "Optimize Memory"}
            </button>
          </div>
          <div className="system-status-grid">
            <div className="system-status-item">
              <span className="prism-muted">App RAM</span>
              <strong>{sysMetrics ? `${sysMetrics.ramMb.toFixed(1)} MB (${sysMetrics.ramPct.toFixed(1)}%)` : "—"}</strong>
            </div>
            <div className="system-status-item">
              <span className="prism-muted">App CPU</span>
              <strong>{sysMetrics ? `${sysMetrics.cpuPct.toFixed(1)}% (${sysMetrics.cores} cores)` : "—"}</strong>
            </div>
            <div className="system-status-item">
              <span className="prism-muted">JS Heap</span>
              <strong>{sysMetrics ? `${sysMetrics.heapMb.toFixed(1)} MB` : "—"}</strong>
            </div>
            <div className="system-status-item">
              <span className="prism-muted">Runtime</span>
              <strong>{sysMetrics?.isElectron ? "Electron Desktop" : "Web Studio"}</strong>
            </div>
          </div>
        </div>
      )}

      {/* Compact Digit-Only Floating RAM & CPU Pill (no footer) */}
      <button
        type="button"
        className="sys-mini-badge"
        onClick={() => setShowSystemStatus((s) => !s)}
        title="System Status — Click for details & memory optimization"
        aria-label="System CPU and RAM Usage"
      >
        <span className="telemetry-dot" />
        <MemoryStick size={11} className="telemetry-icon-ram" />
        <span>{sysMetrics ? `${Math.round(sysMetrics.ramMb)}M` : "—"}</span>
        <span style={{ opacity: 0.45 }}>/</span>
        <Cpu size={11} className="telemetry-icon-cpu" />
        <span>{sysMetrics ? `${sysMetrics.cpuPct.toFixed(1)}%` : "—"}</span>
      </button>
    </div>
  );
}
