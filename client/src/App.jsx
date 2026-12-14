import React, { useEffect, useState } from "react";
import {
  Brain,
  FileText,
  Home,
  MonitorPlay,
  Moon,
  ShieldCheck,
  Sun,
  Zap,
} from "lucide-react";
import { api } from "./api";
import HomePage from "./components/HomePage";
import SyllabusView from "./components/SyllabusView";
import PapersArchiveView from "./components/PapersArchiveView";
import MLLabView from "./components/MLLabView";
import VaultAndBlitzView from "./components/VaultAndBlitzView";
import ExamCenterView from "./components/ExamCenterView";
import "./styles/glassPrism.css";

export default function App() {
  const [tab, setTab] = useState("home"); // home | syllabus | papers | ml | vault
  const [theme, setTheme] = useState(() => localStorage.getItem("gate_theme") || "light");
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
    completedSteps: [],
    completedTopics: [],
  });
  const [history, setHistory] = useState([]);
  const [activeAttempt, setActiveAttempt] = useState(null);
  const [loadingExam, setLoadingExam] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("gate_theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("gate_bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  const loadAll = async () => {
    try {
      const [h, syl, p, hist, prog] = await Promise.all([
        api.getHealth(),
        api.getSyllabus(),
        api.getPapers(),
        api.getExamHistory(),
        api.getProgress(),
      ]);
      setHealth(h);
      setSyllabus(syl);
      setPapers(p.papers || []);
      setHistory(hist.attempts || []);
      if (prog.progress) setProgress(prog.progress);

      api.getMlMetrics().then(setMlMetrics).catch(() => {});
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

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

  // When inside GATE Paper Exam Center: NO app static bar is shown — pure authentic exam screen
  if (activeAttempt) {
    return (
      <ExamCenterView
        initialAttempt={activeAttempt}
        onExitToStudio={() => {
          setActiveAttempt(null);
          loadAll();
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
          <div className="prism-brand-badge">G27</div>
          <div>
            <div>GATE 2027 Prep Studio</div>
            <div style={{ fontSize: 10.5 }} className="prism-muted">
              IIT Madras • CS &amp; GA
            </div>
          </div>
        </div>

        <nav className="prism-nav-pills">
          <button
            className={`prism-pill ${tab === "home" ? "active" : ""}`}
            onClick={() => setTab("home")}
          >
            <Home size={14} /> Home
          </button>
          <button
            className={`prism-pill ${tab === "syllabus" ? "active" : ""}`}
            onClick={() => setTab("syllabus")}
          >
            <ShieldCheck size={14} /> Syllabus
          </button>
          <button
            className={`prism-pill ${tab === "papers" ? "active" : ""}`}
            onClick={() => setTab("papers")}
          >
            <FileText size={14} /> 25-Yr Papers
          </button>
          <button
            className={`prism-pill ${tab === "ml" ? "active" : ""}`}
            onClick={() => setTab("ml")}
          >
            <Brain size={14} /> ML &amp; Rank
          </button>
          <button
            className={`prism-pill ${tab === "vault" ? "active" : ""}`}
            onClick={() => setTab("vault")}
          >
            <Zap size={14} /> Vault &amp; Blitz
          </button>
        </nav>

        <div className="prism-bar-actions">
          <button
            className="prism-theme-btn"
            onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
            title={theme === "dark" ? "Switch to Light Prism" : "Switch to Dark Prism"}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            className="btn-prism-primary"
            style={{ padding: "8px 15px", fontSize: 12.5 }}
            disabled={loadingExam}
            onClick={() => handleStartExam({ mode: "ml-mock-2027" })}
          >
            <MonitorPlay size={14} />
            {loadingExam ? "Launching..." : "Exam Center"}
          </button>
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

        {tab === "home" && (
          <HomePage
            health={health}
            syllabus={syllabus}
            mlMetrics={mlMetrics}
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
            syllabus={syllabus}
            onStartExam={handleStartExam}
            loadingExam={loadingExam}
          />
        )}

        {tab === "papers" && (
          <PapersArchiveView
            papers={papers}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
            onStartExam={handleStartExam}
            loadingExam={loadingExam}
          />
        )}

        {tab === "ml" && (
          <MLLabView mlMetrics={mlMetrics} onRetrained={loadAll} />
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
      </main>
    </div>
  );
}
