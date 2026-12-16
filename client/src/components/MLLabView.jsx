import React, { useState } from "react";
import {
  Activity,
  Brain,
  CheckCircle2,
  Cpu,
  Gauge,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { api } from "../api";
import AnalyticsCharts from "./AnalyticsCharts";

export default function MLLabView({ activeField = "CS", fieldName = "Computer Science & IT", mlMetrics, verificationReport, onRetrained }) {
  const [testText, setTestText] = useState(
    "Consider a 4-way set-associative cache of size 64 KB with 64-byte blocks and 32-bit physical addresses. Find the number of tag bits."
  );
  const [prediction, setPrediction] = useState(null);
  const [classifying, setClassifying] = useState(false);
  const [retraining, setRetraining] = useState(false);

  const handleClassify = async () => {
    if (!testText.trim()) return;
    setClassifying(true);
    try {
      const res = await api.classifyQuestion(testText);
      setPrediction(res);
    } catch (e) {
      setPrediction({ error: e.message });
    } finally {
      setClassifying(false);
    }
  };

  const handleRetrain = async () => {
    setRetraining(true);
    try {
      await api.retrainMl();
      await onRetrained();
    } finally {
      setRetraining(false);
    }
  };

  const ev = mlMetrics?.evaluation;
  const split40_60 = mlMetrics?.split40_60;
  const marksModel = mlMetrics?.marksModel;
  const stats = mlMetrics?.trainingStats;
  const classes = mlMetrics?.classes || [];
  const cm = ev?.confusionMatrix || [];
  const maxCell = Math.max(1, ...cm.flat());

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Model Overview Header */}
      <div className="glass-card prism-edge" style={{ padding: 26 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 14 }}>
          <div>
            <span className="prism-tag purple">
              <Brain size={14} /> Trained on 25 Years of GATE CS PDFs (Converted to Text)
            </span>
            <h1 style={{ margin: "10px 0 6px", fontSize: 25 }}>
              [{activeField}] {fieldName} — ML Prediction Suite &amp; Pattern Analyzer
            </h1>
            {mlMetrics?.pattern && (
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
                <span className="prism-tag blue">Exam Pattern: {mlMetrics.pattern.gaQuestionsPerPaper} GA + {mlMetrics.pattern.coreQuestionsPerPaper} Core = 100 Marks</span>
                <span className="prism-tag green">MCQ: {mlMetrics.pattern.mcqPct}%</span>
                <span className="prism-tag purple">NAT: {mlMetrics.pattern.natPct}%</span>
                <span className="prism-tag amber">MSQ: {mlMetrics.pattern.msqPct}%</span>
                {mlMetrics?.branchClassifier && (
                  <span className="prism-tag">
                    35-Field Branch Classifier CV: {(mlMetrics.branchClassifier.accuracy * 100).toFixed(1)}%
                  </span>
                )}
              </div>
            )}
            <p style={{ margin: 0, fontSize: 13.5, maxWidth: 820 }} className="prism-muted">
              <strong>Architecture:</strong> {mlMetrics?.architecture || "TF-IDF + Balanced-NB + Class-Weighted LogReg + CosineCentroid + Ridge Trend"}
            </p>
          </div>
          <button className="btn-prism-glass" disabled={retraining} onClick={handleRetrain}>
            <RefreshCw size={15} />
            {retraining ? "Retraining on Corpus..." : "Retrain All 3 ML Models"}
          </button>
        </div>

        <div className="prism-grid-4" style={{ marginTop: 18 }}>
          <div className="glass-subcard" style={{ padding: 16 }}>
            <div style={{ fontSize: 12 }} className="prism-muted">Model 1: Topic CV Accuracy</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: "#0071e3" }}>
              {ev ? `${(ev.accuracy * 100).toFixed(2)}%` : "—"}
            </div>
            <div style={{ fontSize: 12, color: "#10b981", fontWeight: 600 }}>
              Macro-F1: {ev ? `${(ev.macroF1 * 100).toFixed(2)}%` : "—"}
            </div>
            {split40_60 && (
              <div style={{ fontSize: 11.5, marginTop: 4, color: "#38bdf8", fontWeight: 600 }}>
                40/60 Split Acc: {(split40_60.accuracy * 100).toFixed(2)}% ({split40_60.trainSamples}tr / {split40_60.testSamples}te)
              </div>
            )}
          </div>
          <div className="glass-subcard" style={{ padding: 16 }}>
            <div style={{ fontSize: 12 }} className="prism-muted">Model 2: Marks (1m vs 2m) CV</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: "#6366f1" }}>
              {marksModel?.cvAccuracy ? `${(marksModel.cvAccuracy * 100).toFixed(2)}%` : "—"}
            </div>
            <div style={{ fontSize: 12 }} className="prism-muted">
              Trained on {marksModel?.samples ?? 0} digital Qs
            </div>
          </div>
          <div className="glass-subcard" style={{ padding: 16 }}>
            <div style={{ fontSize: 12 }} className="prism-muted">Training Corpus</div>
            <div style={{ fontSize: 28, fontWeight: 800 }}>
              {stats?.totalCorpusQuestions ?? "—"}
            </div>
            <div style={{ fontSize: 12 }} className="prism-muted">
              {stats?.highConfidenceTrainingSamples ?? 0} labeled + {stats?.syllabusAnchorSamples ?? 0} anchors
            </div>
          </div>
          <div className="glass-subcard" style={{ padding: 16 }}>
            <div style={{ fontSize: 12 }} className="prism-muted">TF-IDF Vocabulary</div>
            <div style={{ fontSize: 28, fontWeight: 800 }}>
              {stats?.vocabSize?.toLocaleString() ?? "—"}
            </div>
            <div style={{ fontSize: 12, color: "#ef4444", fontWeight: 600 }}>
              {stats?.outOfSyllabusFiltered ?? 0} out-of-syllabus rejected
            </div>
          </div>
        </div>
      </div>

      {/* Interactive SVG Blueprint Chart + Score/AIR Rank Predictor */}
      <AnalyticsCharts blueprint={mlMetrics?.blueprint2027 || []} />

      {/* 3-Pass Triple-Verification Audit Report */}
      {verificationReport && (
        <div className="glass-card prism-edge" style={{ padding: 22 }}>
          <h3 style={{ margin: "0 0 8px", display: "flex", alignItems: "center", gap: 8 }}>
            <ShieldCheck size={18} color="#10b981" />
            3-Pass Answer Key &amp; ML Prediction Audit ({verificationReport.totalKeyedQuestions} Keyed Questions / {verificationReport.keyedPapersCount} Papers)
          </h3>
          <div className="prism-grid-3" style={{ marginTop: 12 }}>
            <div className="glass-subcard" style={{ padding: 14 }}>
              <div style={{ fontSize: 11.5 }} className="prism-muted">Pass 1: Key &amp; Marking Integrity</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#10b981", marginTop: 4 }}>
                {verificationReport.pass1_keyAndMarkingIntegrity?.ratePct}%
              </div>
              <div style={{ fontSize: 12 }} className="prism-muted">
                {verificationReport.pass1_keyAndMarkingIntegrity?.passed} / {verificationReport.pass1_keyAndMarkingIntegrity?.total} verified
              </div>
            </div>
            <div className="glass-subcard" style={{ padding: 14 }}>
              <div style={{ fontSize: 11.5 }} className="prism-muted">Pass 2: MCQ Option Alignment</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#0071e3", marginTop: 4 }}>
                {verificationReport.pass2_optionAndPaperAlignment?.ratePct}%
              </div>
              <div style={{ fontSize: 12 }} className="prism-muted">
                {verificationReport.pass2_optionAndPaperAlignment?.passed} / {verificationReport.pass2_optionAndPaperAlignment?.total} options matched
              </div>
            </div>
            <div className="glass-subcard" style={{ padding: 14 }}>
              <div style={{ fontSize: 11.5 }} className="prism-muted">Pass 3: ML Syllabus Consistency</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#6366f1", marginTop: 4 }}>
                {verificationReport.pass3_mlSyllabusAlignment?.ratePct}%
              </div>
              <div style={{ fontSize: 12 }} className="prism-muted">
                {verificationReport.pass3_mlSyllabusAlignment?.passed} / {verificationReport.pass3_mlSyllabusAlignment?.total} aligned
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Multi-Algorithm Benchmark Leaderboard */}
      {mlMetrics?.algorithmBenchmarks?.length > 0 && (
        <div className="glass-card prism-edge" style={{ padding: 22 }}>
          <h3 style={{ margin: "0 0 6px", display: "flex", alignItems: "center", gap: 8 }}>
            <Brain size={18} color="#6366f1" />
            Multi-Algorithm 5-Fold Cross-Validation Leaderboard ({activeField})
          </h3>
          <p style={{ margin: "0 0 12px", fontSize: 13 }} className="prism-muted">
            Long-run benchmark comparing 5 distinct ML architectures + Stacked Meta-Ensemble on the same stratified folds.
          </p>
          <div className="prism-table-wrap">
            <table className="prism-table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>ML Algorithm</th>
                  <th>5-Fold CV Accuracy</th>
                  <th>Macro-F1 Score</th>
                  <th>Training Time</th>
                </tr>
              </thead>
              <tbody>
                {mlMetrics.algorithmBenchmarks.map((b, i) => (
                  <tr key={b.algorithm}>
                    <td><strong>#{i + 1}</strong></td>
                    <td>
                      <strong>{b.algorithm}</strong>
                      {i === 0 && (
                        <span className="prism-tag green" style={{ marginLeft: 8 }}>Best</span>
                      )}
                    </td>
                    <td><strong>{(b.accuracy * 100).toFixed(2)}%</strong></td>
                    <td>{(b.macroF1 * 100).toFixed(2)}%</td>
                    <td>{b.cvSeconds}s</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Live Syllabus Boundary & Topic Classifier */}
      <div className="glass-card prism-edge" style={{ padding: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
          <Sparkles size={18} color="#0071e3" />
          <h2 style={{ margin: 0, fontSize: 20 }}>
            Live GATE 2027 Syllabus Boundary, Topic &amp; Marks Predictor
          </h2>
        </div>
        <p style={{ margin: "0 0 12px", fontSize: 13.5 }} className="prism-muted">
          Paste any question below to predict its GATE 2027 syllabus section, expected marks tier (1m vs 2m), and verify whether it passes the strict Out-of-Syllabus Gate.
        </p>

        <textarea
          className="prism-textarea"
          rows={3}
          value={testText}
          onChange={(e) => setTestText(e.target.value)}
        />
        <div style={{ display: "flex", gap: 10, marginTop: 10, flexWrap: "wrap" }}>
          <button className="btn-prism-primary" disabled={classifying} onClick={handleClassify}>
            <Cpu size={16} />
            {classifying ? "Predicting..." : "Predict Topic, Marks & Syllabus Gate"}
          </button>
          <button
            className="btn-prism-glass btn-prism-sm"
            onClick={() =>
              setTestText("Compute the cyclomatic complexity of a control flow graph in software engineering testing using COCOMO.")
            }
          >
            Test Out-of-Syllabus Example
          </button>
          <button
            className="btn-prism-glass btn-prism-sm"
            onClick={() =>
              setTestText("Find the conflict serializability precedence graph and B+ tree order for a relational database transaction.")
            }
          >
            Test DBMS Example
          </button>
        </div>

        {prediction && !prediction.error && (
          <div
            className="glass-subcard"
            style={{
              marginTop: 16,
              padding: 18,
              borderColor: prediction.inSyllabus ? "rgba(16,185,129,0.45)" : "rgba(239,68,68,0.45)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              {prediction.inSyllabus ? (
                <span className="prism-tag green">
                  <ShieldCheck size={14} /> IN GATE 2027 SYLLABUS
                </span>
              ) : (
                <span className="prism-tag red">
                  <ShieldAlert size={14} /> OUT OF GATE 2027 SYLLABUS — BLOCKED
                </span>
              )}
              <strong style={{ fontSize: 16 }}>
                {prediction.predictedCode}: {prediction.predictedTitle}
              </strong>
              <span className="prism-tag blue">
                Confidence: {(prediction.confidence * 100).toFixed(1)}%
              </span>
              {prediction.predictedMarks && (
                <span className="prism-tag amber">
                  <Gauge size={13} /> Est. {prediction.predictedMarks}-Mark Tier
                </span>
              )}
            </div>
            {prediction.outOfSyllabusReason && (
              <div style={{ marginTop: 8, color: "#ef4444", fontSize: 13.5, fontWeight: 600 }}>
                Boundary Gate Reason: {prediction.outOfSyllabusReason}
              </div>
            )}
            <div style={{ display: "flex", gap: 10, marginTop: 10, flexWrap: "wrap" }}>
              {(prediction.top3 || []).map((t) => (
                <span key={t.code} className="prism-tag">
                  {t.code} ({t.title}): {(t.probability * 100).toFixed(1)}%
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 2027 Blueprint & Per-Class Metrics */}
      <div className="prism-grid-2">
        <div className="glass-card" style={{ padding: 22 }}>
          <h3 style={{ margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8 }}>
            <Activity size={18} color="#0071e3" />
            GATE 2027 Predicted Blueprint (Ridge Trend)
          </h3>
          <div className="prism-table-wrap">
            <table className="prism-table">
              <thead>
                <tr>
                  <th>Section</th>
                  <th>Hist Qs</th>
                  <th>Recent (22–26)</th>
                  <th>ML 2027 Marks</th>
                </tr>
              </thead>
              <tbody>
                {(mlMetrics?.blueprint2027 || []).map((b) => (
                  <tr key={b.code}>
                    <td><strong>{b.code}</strong> {b.title}</td>
                    <td>{b.historicalQuestions}</td>
                    <td>{b.recent2022_2026Marks}m</td>
                    <td>
                      <span className="prism-tag purple">{b.mlPredicted2027Marks}m</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-card" style={{ padding: 22 }}>
          <h3 style={{ margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8 }}>
            <CheckCircle2 size={18} color="#10b981" />
            Per-Section Precision / Recall / F1 (5-Fold CV)
          </h3>
          <div className="prism-table-wrap">
            <table className="prism-table">
              <thead>
                <tr>
                  <th>Class</th>
                  <th>Support</th>
                  <th>Precision</th>
                  <th>Recall</th>
                  <th>F1</th>
                </tr>
              </thead>
              <tbody>
                {(ev?.perClass || []).map((pc) => (
                  <tr key={pc.code}>
                    <td><strong>{pc.code}</strong></td>
                    <td>{pc.support}</td>
                    <td>{(pc.precision * 100).toFixed(1)}%</td>
                    <td>{(pc.recall * 100).toFixed(1)}%</td>
                    <td><strong>{(pc.f1 * 100).toFixed(1)}%</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 14x14 Confusion Matrix Heatmap */}
      {cm.length > 0 && (
        <div className="glass-card" style={{ padding: 22 }}>
          <h3 style={{ margin: "0 0 12px" }}>14 × 14 Syllabus Confusion Matrix (Out-of-Fold CV)</h3>
          <div style={{ overflowX: "auto" }}>
            <table style={{ borderCollapse: "collapse", fontSize: 11.5, width: "100%" }}>
              <thead>
                <tr>
                  <th style={{ padding: 6, textAlign: "left" }}>True \ Pred</th>
                  {classes.map((c) => (
                    <th key={c} style={{ padding: 6, textAlign: "center" }}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cm.map((row, rIdx) => (
                  <tr key={classes[rIdx]}>
                    <td style={{ padding: 6, fontWeight: 700 }}>{classes[rIdx]}</td>
                    {row.map((val, cIdx) => {
                      const intensity = val / maxCell;
                      const isDiag = rIdx === cIdx;
                      const bg = isDiag
                        ? `rgba(16, 185, 129, ${0.14 + intensity * 0.72})`
                        : val > 0
                        ? `rgba(239, 68, 68, ${0.14 + intensity * 0.52})`
                        : "transparent";
                      return (
                        <td
                          key={cIdx}
                          style={{
                            padding: 6,
                            textAlign: "center",
                            background: bg,
                            border: "1px solid rgba(148,163,184,0.22)",
                            fontWeight: isDiag ? 700 : 400,
                          }}
                        >
                          {val}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
