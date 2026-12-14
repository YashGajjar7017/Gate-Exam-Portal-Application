import React, { useState } from "react";
import {
  Bookmark,
  BookOpenCheck,
  CheckCircle2,
  Flame,
  RotateCcw,
  Trash2,
  XCircle,
  Zap,
} from "lucide-react";

const FORMULA_CARDS = [
  {
    code: "CS-1",
    title: "Discrete Math & Probability",
    formulas: [
      "Euler Planar Formula: V - E + F = 2 (connected planar graph); E <= 3V - 6",
      "Bayes Theorem: P(A|B) = P(B|A)P(A) / P(B); Variance Var(X) = E[X²] - (E[X])²",
      "Poisson: P(X=k) = (e^-λ λ^k)/k!, Mean = Var = λ; Exponential Mean = 1/λ",
      "Eigenvalues of f(A): f(λ); det(A) = Π λ_i; trace(A) = Σ λ_i",
    ],
  },
  {
    code: "CS-2",
    title: "Digital Logic & IEEE 754",
    formulas: [
      "n-bit 2's Complement Range: -2^(n-1) to +(2^(n-1) - 1)",
      "Boolean: A + A'B = A + B; (A+B)(A+C) = A + BC; De Morgan: (AB)' = A' + B'",
      "IEEE-754 Single (32-bit): 1 Sign + 8 Exp (bias 127) + 23 Mantissa: (-1)^S × 1.M × 2^(E-127)",
      "Mod-N Ripple Counter needs ceil(log2(N)) flip-flops",
    ],
  },
  {
    code: "CS-3",
    title: "COA: Cache & Pipelining",
    formulas: [
      "Address = [Tag | Index | Block Offset]; Offset = log2(Block Size), Index = log2(#Sets)",
      "k-stage Pipeline Speedup S = (k · n) / (k + n - 1) -> k as n -> ∞",
      "Effective CPI = Base CPI + Stall Cycles/Inst; AMAT = Hit Time + Miss Rate × Miss Penalty",
      "DMA Cycle Stealing vs Burst Mode: Data transfer rate = Bus Width / Bus Cycle",
    ],
  },
  {
    code: "CS-4 / CS-5",
    title: "DS, Algorithms & Recurrences",
    formulas: [
      "Master Theorem: T(n) = aT(n/b) + Θ(n^d): compare log_b(a) vs d",
      "Binary Tree: Leaf nodes n0 = n2 + 1; Max nodes at height h = 2^(h+1) - 1",
      "Sorting Worst Case: Merge/Heap = Θ(n log n); Quick/Insertion = Θ(n²)",
      "Dijkstra (Min-Heap): O((V+E) log V); Bellman-Ford: O(VE); Floyd-Warshall: O(V³)",
    ],
  },
  {
    code: "CS-6 / CS-7",
    title: "TOC & Compiler Design",
    formulas: [
      "Closure: Regular closed under Union, Concat, Kleene*, Complement, Intersection, Reversal",
      "CFL NOT closed under Intersection and Complement (DCFL closed under Complement)",
      "Parser Power: LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)",
      "LL(1) requires no Left Recursion, Left Factored, disjoint FIRST/FOLLOW sets",
    ],
  },
  {
    code: "CS-8",
    title: "Operating Systems",
    formulas: [
      "Turnaround = Completion - Arrival; Waiting = Turnaround - Burst",
      "Effective Memory Access Time (TLB): EMAT = α(t_TLB + t_mem) + (1-α)(t_TLB + 2·t_mem)",
      "Page Fault EMAT = (1-p)·t_mem + p·t_pagefault; Multi-level page table reduces memory",
      "Deadlock Avoidance (Banker's): Safe sequence exists => No deadlock",
    ],
  },
  {
    code: "CS-9",
    title: "Databases & Transactions",
    formulas: [
      "BCNF: For every X -> Y (non-trivial), X must be a Superkey",
      "3NF: X -> Y either X is Superkey OR Y is a Prime Attribute",
      "Conflict Serializability: Precedence graph must be acyclic (DAG)",
      "B+ Tree Order p: Max pointers = p, Max keys = p-1; Leaf has data pointers + next pointer",
    ],
  },
  {
    code: "CS-10",
    title: "Computer Networks",
    formulas: [
      "Transmission Delay Tt = L / BW; Propagation Delay Tp = d / v; Efficiency (Stop&Wait) = 1 / (1 + 2a), a = Tp/Tt",
      "Go-Back-N max window = 2^k - 1; Selective Repeat max window = 2^(k-1)",
      "IPv4 Fragmentation: Fragment Offset is in units of 8 bytes; Payload must be multiple of 8",
      "TCP Throughput <= W_max / RTT; Slow Start doubles cwnd per RTT until ssthresh",
    ],
  },
];

const BLITZ_QUESTIONS = [
  {
    id: "BLZ-1",
    code: "CS-3",
    stem: "A direct-mapped cache has 256 KB capacity with 64-byte block size. For a 32-bit physical address, how many bits are used for the TAG?",
    options: { A: "14", B: "16", C: "18", D: "12" },
    ans: "A",
    exp: "256 KB / 64 B = 4096 blocks => Index = 12 bits. Offset = log2(64) = 6 bits. Tag = 32 - 12 - 6 = 14 bits.",
  },
  {
    id: "BLZ-2",
    code: "CS-8",
    stem: "If TLB hit ratio is 90%, TLB access time is 10 ns, and main memory access time is 100 ns (single-level paging), what is the Effective Memory Access Time (ns)?",
    options: { A: "110 ns", B: "120 ns", C: "130 ns", D: "140 ns" },
    ans: "B",
    exp: "EMAT = 0.9*(10 + 100) + 0.1*(10 + 200) = 99 + 21 = 120 ns.",
  },
  {
    id: "BLZ-3",
    code: "CS-9",
    stem: "Which normal form eliminates all partial functional dependencies of non-prime attributes on candidate keys, while still permitting transitive dependencies?",
    options: { A: "1NF", B: "2NF", C: "3NF", D: "BCNF" },
    ans: "B",
    exp: "2NF eliminates partial dependencies; 3NF eliminates transitive dependencies.",
  },
  {
    id: "BLZ-4",
    code: "CS-10",
    stem: "In Selective Repeat ARQ with 4-bit sequence numbers, what is the maximum sender window size?",
    options: { A: "15", B: "16", C: "8", D: "7" },
    ans: "C",
    exp: "Selective Repeat max window = 2^(k-1) = 2^(4-1) = 8.",
  },
  {
    id: "BLZ-5",
    code: "GA-3",
    stem: "In a knock-out tournament with 128 players and no ties, how many total matches are needed to determine the champion?",
    options: { A: "128", B: "127", C: "64", D: "63" },
    ans: "B",
    exp: "Each match eliminates 1 player; 127 eliminations require 127 matches.",
  },
];

export default function VaultAndBlitzView({ bookmarks = [], onRemoveBookmark, onClearBookmarks }) {
  const [subTab, setSubTab] = useState("formulas"); // formulas | blitz | bookmarks
  const [blitzIdx, setBlitzIdx] = useState(0);
  const [blitzPicked, setBlitzPicked] = useState({});

  const currentBlitz = BLITZ_QUESTIONS[blitzIdx];
  const picked = blitzPicked[currentBlitz.id];
  const blitzScore = BLITZ_QUESTIONS.filter((q) => blitzPicked[q.id] === q.ans).length;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div className="glass-card prism-edge" style={{ padding: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <span className="prism-tag purple">
              <Zap size={14} /> High-Yield Revision Suite
            </span>
            <h1 style={{ margin: "8px 0 4px", fontSize: 25 }}>
              Formula Vault, 5-Min Quick Blitz &amp; Saved Bookmarks
            </h1>
            <p style={{ margin: 0, fontSize: 13.5 }} className="prism-muted">
              Rapidly revise GATE 2027 formulas, drill 60-second conceptual questions, and review your bookmarked PYQs.
            </p>
          </div>
          <div className="prism-nav-pills">
            <button className={`prism-pill ${subTab === "formulas" ? "active" : ""}`} onClick={() => setSubTab("formulas")}>
              <BookOpenCheck size={14} /> Formula Vault (8)
            </button>
            <button className={`prism-pill ${subTab === "blitz" ? "active" : ""}`} onClick={() => setSubTab("blitz")}>
              <Flame size={14} /> Quick Blitz (5 Qs)
            </button>
            <button className={`prism-pill ${subTab === "bookmarks" ? "active" : ""}`} onClick={() => setSubTab("bookmarks")}>
              <Bookmark size={14} /> Bookmarks ({bookmarks.length})
            </button>
          </div>
        </div>
      </div>

      {subTab === "formulas" && (
        <div className="prism-grid-2">
          {FORMULA_CARDS.map((card) => (
            <div key={card.code} className="glass-card glass-card-hover" style={{ padding: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <span className="prism-tag blue">{card.code}</span>
                <h3 style={{ margin: 0, fontSize: 17 }}>{card.title}</h3>
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 8, fontSize: 13.5, lineHeight: 1.5 }}>
                {card.formulas.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {subTab === "blitz" && (
        <div className="glass-card prism-edge" style={{ padding: 26, maxWidth: 820, margin: "0 auto", width: "100%" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span className="prism-tag blue">Question {blitzIdx + 1} / {BLITZ_QUESTIONS.length}</span>
              <span className="prism-tag purple">{currentBlitz.code}</span>
            </div>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <span className="prism-tag green">Score: {blitzScore} / {BLITZ_QUESTIONS.length}</span>
              <button
                className="btn-prism-glass btn-prism-sm"
                onClick={() => {
                  setBlitzPicked({});
                  setBlitzIdx(0);
                }}
              >
                <RotateCcw size={13} /> Reset
              </button>
            </div>
          </div>

          <p style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.55, margin: "0 0 16px" }}>
            {currentBlitz.stem}
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {["A", "B", "C", "D"].map((k) => {
              const isChosen = picked === k;
              const isCorrect = currentBlitz.ans === k;
              let bg = "var(--glass-surface-subtle)";
              let borderColor = "var(--glass-border)";
              if (picked) {
                if (isCorrect) {
                  bg = "rgba(16, 185, 129, 0.18)";
                  borderColor = "#10b981";
                } else if (isChosen) {
                  bg = "rgba(239, 68, 68, 0.18)";
                  borderColor = "#ef4444";
                }
              }
              return (
                <button
                  key={k}
                  onClick={() => setBlitzPicked((p) => ({ ...p, [currentBlitz.id]: k }))}
                  style={{
                    textAlign: "left",
                    padding: "12px 16px",
                    borderRadius: 14,
                    border: `1.5px solid ${borderColor}`,
                    background: bg,
                    color: "var(--prism-ink)",
                    fontSize: 14.5,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span><strong>({k})</strong> {currentBlitz.options[k]}</span>
                  {picked && isCorrect && <CheckCircle2 size={18} color="#10b981" />}
                  {picked && isChosen && !isCorrect && <XCircle size={18} color="#ef4444" />}
                </button>
              );
            })}
          </div>

          {picked && (
            <div className="glass-subcard" style={{ marginTop: 16, padding: 14, fontSize: 13.5 }}>
              <strong>Explanation:</strong> {currentBlitz.exp}
            </div>
          )}

          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 18 }}>
            <button
              className="btn-prism-glass btn-prism-sm"
              disabled={blitzIdx === 0}
              onClick={() => setBlitzIdx((i) => i - 1)}
            >
              Previous
            </button>
            <button
              className="btn-prism-primary"
              style={{ padding: "7px 16px", fontSize: 13 }}
              disabled={blitzIdx === BLITZ_QUESTIONS.length - 1}
              onClick={() => setBlitzIdx((i) => i + 1)}
            >
              Next Question
            </button>
          </div>
        </div>
      )}

      {subTab === "bookmarks" && (
        <div className="glass-card" style={{ padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h3 style={{ margin: 0 }}>Saved Revision Bookmarks ({bookmarks.length})</h3>
            {bookmarks.length > 0 && (
              <button className="btn-prism-glass btn-prism-sm" onClick={onClearBookmarks}>
                <Trash2 size={13} /> Clear All
              </button>
            )}
          </div>
          {bookmarks.length === 0 ? (
            <p className="prism-muted">
              No questions bookmarked yet. Open the <strong>25-Year Papers</strong> tab and click the Bookmark icon on any tricky question to save it here for final revision.
            </p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {bookmarks.map((q) => (
                <div key={q.qid} className="glass-subcard" style={{ padding: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 10, marginBottom: 6 }}>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      <span className="prism-tag blue">{q.paperId} Q.{q.qNum}</span>
                      <span className="prism-tag purple">{q.syllabusCode}: {q.syllabusTitle}</span>
                    </div>
                    <button
                      className="btn-prism-glass btn-prism-sm"
                      onClick={() => onRemoveBookmark(q.qid)}
                    >
                      Remove
                    </button>
                  </div>
                  <div style={{ fontSize: 14, whiteSpace: "pre-wrap" }}>{q.stem}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
