import React, { useEffect, useState } from "react";
import {
  BookOpen,
  Brain,
  FileText,
  Home,
  MonitorPlay,
  ShieldCheck,
} from "lucide-react";
import { api } from "./api";
import HomePage from "./components/HomePage";
import SyllabusView from "./components/SyllabusView";
import PapersArchiveView from "./components/PapersArchiveView";
import MLLabView from "./components/MLLabView";
import ExamCenterView from "./components/ExamCenterView";
import "./styles/glassPrism.css";

export default function App() {
  const [tab, setTab] = useState("home"); // home | syllabus | papers | ml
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

      {/* Floating Apple Glass Prism Dock */}
      <div style={{ padding: "14px 22px 0" }}>
        <nav className="prism-navbar">
          <div className="prism-brand">
            <div className="prism-brand-badge">G27</div>
            <div>
              <div>GATE 2027 Prep Studio</div>
              <div style={{ fontSize: 11, color: "#64748b", fontWeight: 500 }}>
                IIT Madras • CS &amp; GA CBT Simulator
              </div>
            </div>
          </div>

          <div className="prism-nav-pills">
            <button
              className={`prism-pill ${tab === "home" ? "active" : ""}`}
              onClick={() => setTab("home")}
            >
              <Home size={14} /> Home &amp; Procedure
            </button>
            <button
              className={`prism-pill ${tab === "syllabus" ? "active" : ""}`}
              onClick={() => setTab("syllabus")}
            >
              <ShieldCheck size={14} /> 2027 Syllabus
            </button>
            <button
              className={`prism-pill ${tab === "papers" ? "active" : ""}`}
              onClick={() => setTab("papers")}
            >
              <FileText size={14} /> 25-Year Papers
            </button>
            <button
              className={`prism-pill ${tab === "ml" ? "active" : ""}`}
              onClick={() => setTab("ml")}
            >
              <Brain size={14} /> ML Model &amp; Trends
            </button>
          </div>

          <button
            className="btn-prism-primary"
            style={{ padding: "8px 16px", fontSize: 13 }}
            disabled={loadingExam}
            onClick={() => handleStartExam({ mode: "ml-mock-2027" })}
          >
            <MonitorPlay size={15} />
            {loadingExam ? "Launching..." : "Exam Center"}
          </button>
        </nav>
      </div>

      <main className="prism-container">
        {errorMsg && (
          <div
            className="glass-card"
            style={{
              padding: "12px 18px",
              marginBottom: 18,
              background: "rgba(254, 226, 226, 0.85)",
              color: "#991b1b",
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
            onStartExam={handleStartExam}
            loadingExam={loadingExam}
          />
        )}

        {tab === "ml" && (
          <MLLabView mlMetrics={mlMetrics} onRetrained={loadAll} />
        )}
      </main>
    </div>
  );
}
