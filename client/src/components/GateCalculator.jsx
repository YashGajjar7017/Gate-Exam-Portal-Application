import React, { useState } from "react";
import { X } from "lucide-react";

/**
 * Authentic GATE / TCS iON Virtual Scientific Calculator
 */
export default function GateCalculator({ onClose }) {
  const [display, setDisplay] = useState("0");
  const [expr, setExpr] = useState("");
  const [memory, setMemory] = useState(0);
  const [degMode, setDegMode] = useState(true);
  const [pendingOp, setPendingOp] = useState(null);
  const [storedVal, setStoredVal] = useState(null);
  const [resetNext, setResetNext] = useState(false);

  const toRad = (v) => (degMode ? (v * Math.PI) / 180 : v);
  const fromRad = (v) => (degMode ? (v * 180) / Math.PI : v);

  const factorial = (n) => {
    const k = Math.floor(n);
    if (k < 0 || k > 170) return NaN;
    let r = 1;
    for (let i = 2; i <= k; i++) r *= i;
    return r;
  };

  const formatNum = (num) => {
    if (!Number.isFinite(num)) return "Error";
    return String(Number(num.toPrecision(12)));
  };

  const inputDigit = (d) => {
    if (resetNext || display === "0" || display === "Error") {
      setDisplay(d === "." ? "0." : d);
      setResetNext(false);
    } else {
      if (d === "." && display.includes(".")) return;
      setDisplay(display + d);
    }
  };

  const applyUnary = (fnName, fn) => {
    const val = parseFloat(display);
    if (Number.isNaN(val)) return;
    const out = fn(val);
    setExpr(`${fnName}(${display})`);
    setDisplay(formatNum(out));
    setResetNext(true);
  };

  const applyBinary = (op) => {
    const curr = parseFloat(display);
    if (Number.isNaN(curr)) return;
    if (pendingOp && storedVal !== null && !resetNext) {
      const res = evaluateBinary(storedVal, curr, pendingOp);
      setStoredVal(res);
      setDisplay(formatNum(res));
      setExpr(`${formatNum(res)} ${op}`);
    } else {
      setStoredVal(curr);
      setExpr(`${display} ${op}`);
    }
    setPendingOp(op);
    setResetNext(true);
  };

  const evaluateBinary = (a, b, op) => {
    switch (op) {
      case "+": return a + b;
      case "-": return a - b;
      case "*": return a * b;
      case "/": return b === 0 ? NaN : a / b;
      case "^": return Math.pow(a, b);
      case "mod": return a % b;
      case "yroot": return Math.pow(a, 1 / b);
      default: return b;
    }
  };

  const handleEquals = () => {
    if (!pendingOp || storedVal === null) return;
    const curr = parseFloat(display);
    const res = evaluateBinary(storedVal, curr, pendingOp);
    setExpr(`${storedVal} ${pendingOp} ${curr} =`);
    setDisplay(formatNum(res));
    setStoredVal(null);
    setPendingOp(null);
    setResetNext(true);
  };

  const handleClear = () => {
    setDisplay("0");
    setExpr("");
    setPendingOp(null);
    setStoredVal(null);
    setResetNext(false);
  };

  const btnStyle = (bg = "#f8fafc", color = "#111827") => ({
    padding: "6px 4px",
    fontSize: 12,
    fontWeight: 700,
    border: "1px solid #cbd5e1",
    borderRadius: 3,
    background: bg,
    color,
    cursor: "pointer",
  });

  return (
    <div
      style={{
        position: "fixed",
        top: 96,
        right: 280,
        width: 390,
        background: "#e5e7eb",
        border: "2px solid #2b77b5",
        borderRadius: 6,
        boxShadow: "0 18px 42px rgba(0,0,0,0.32)",
        zIndex: 280,
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          background: "#2b77b5",
          color: "#fff",
          padding: "7px 12px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 13,
          fontWeight: 700,
        }}
      >
        <span>Scientific Calculator (GATE Official)</span>
        <button
          onClick={onClose}
          style={{
            background: "transparent",
            border: "none",
            color: "#fff",
            cursor: "pointer",
            display: "grid",
            placeItems: "center",
          }}
        >
          <X size={16} />
        </button>
      </div>

      <div style={{ padding: 10 }}>
        <div
          style={{
            background: "#fff",
            border: "1px solid #9ca3af",
            padding: "6px 10px",
            marginBottom: 8,
            borderRadius: 3,
            textAlign: "right",
          }}
        >
          <div style={{ fontSize: 11, color: "#64748b", minHeight: 15, fontFamily: "monospace" }}>
            {expr} {memory !== 0 ? `[M=${formatNum(memory)}]` : ""}
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, fontFamily: "monospace", color: "#0f172a" }}>
            {display}
          </div>
        </div>

        <div style={{ display: "flex", gap: 6, marginBottom: 8, alignItems: "center", fontSize: 12 }}>
          <label style={{ display: "flex", alignItems: "center", gap: 4, cursor: "pointer" }}>
            <input type="radio" checked={degMode} onChange={() => setDegMode(true)} /> Deg
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: 4, cursor: "pointer" }}>
            <input type="radio" checked={!degMode} onChange={() => setDegMode(false)} /> Rad
          </label>
          <div style={{ marginLeft: "auto", display: "flex", gap: 4 }}>
            <button style={btnStyle("#fef2f2", "#b91c1c")} onClick={() => setMemory(0)}>MC</button>
            <button style={btnStyle()} onClick={() => { setDisplay(formatNum(memory)); setResetNext(true); }}>MR</button>
            <button style={btnStyle()} onClick={() => setMemory(parseFloat(display) || 0)}>MS</button>
            <button style={btnStyle()} onClick={() => setMemory((m) => m + (parseFloat(display) || 0))}>M+</button>
            <button style={btnStyle()} onClick={() => setMemory((m) => m - (parseFloat(display) || 0))}>M-</button>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 5 }}>
          <button style={btnStyle()} onClick={() => applyUnary("sin", (x) => Math.sin(toRad(x)))}>sin</button>
          <button style={btnStyle()} onClick={() => applyUnary("cos", (x) => Math.cos(toRad(x)))}>cos</button>
          <button style={btnStyle()} onClick={() => applyUnary("tan", (x) => Math.tan(toRad(x)))}>tan</button>
          <button style={btnStyle()} onClick={() => applyUnary("ln", Math.log)}>ln</button>
          <button style={btnStyle()} onClick={() => applyUnary("log", Math.log10)}>log</button>
          <button style={btnStyle("#fee2e2", "#b91c1c")} onClick={handleClear}>C</button>

          <button style={btnStyle()} onClick={() => applyUnary("asin", (x) => fromRad(Math.asin(x)))}>sin⁻¹</button>
          <button style={btnStyle()} onClick={() => applyUnary("acos", (x) => fromRad(Math.acos(x)))}>cos⁻¹</button>
          <button style={btnStyle()} onClick={() => applyUnary("atan", (x) => fromRad(Math.atan(x)))}>tan⁻¹</button>
          <button style={btnStyle()} onClick={() => applyUnary("e^x", Math.exp)}>eˣ</button>
          <button style={btnStyle()} onClick={() => applyUnary("10^x", (x) => Math.pow(10, x))}>10ˣ</button>
          <button style={btnStyle("#fee2e2", "#b91c1c")} onClick={() => setDisplay((d) => (d.length > 1 ? d.slice(0, -1) : "0"))}>⌫</button>

          <button style={btnStyle()} onClick={() => applyUnary("x^2", (x) => x * x)}>x²</button>
          <button style={btnStyle()} onClick={() => applyUnary("x^3", (x) => x * x * x)}>x³</button>
          <button style={btnStyle()} onClick={() => applyBinary("^")}>xʸ</button>
          <button style={btnStyle()} onClick={() => applyUnary("sqrt", Math.sqrt)}>√x</button>
          <button style={btnStyle()} onClick={() => applyUnary("1/x", (x) => 1 / x)}>1/x</button>
          <button style={btnStyle("#e0f2fe", "#0369a1")} onClick={() => applyBinary("/")}>÷</button>

          <button style={btnStyle()} onClick={() => applyUnary("n!", factorial)}>n!</button>
          <button style={btnStyle("#fff")} onClick={() => inputDigit("7")}>7</button>
          <button style={btnStyle("#fff")} onClick={() => inputDigit("8")}>8</button>
          <button style={btnStyle("#fff")} onClick={() => inputDigit("9")}>9</button>
          <button style={btnStyle("#e0f2fe", "#0369a1")} onClick={() => applyBinary("mod")}>Mod</button>
          <button style={btnStyle("#e0f2fe", "#0369a1")} onClick={() => applyBinary("*")}>×</button>

          <button style={btnStyle()} onClick={() => { setDisplay(formatNum(Math.PI)); setResetNext(true); }}>π</button>
          <button style={btnStyle("#fff")} onClick={() => inputDigit("4")}>4</button>
          <button style={btnStyle("#fff")} onClick={() => inputDigit("5")}>5</button>
          <button style={btnStyle("#fff")} onClick={() => inputDigit("6")}>6</button>
          <button style={btnStyle()} onClick={() => { setDisplay(formatNum(Math.E)); setResetNext(true); }}>e</button>
          <button style={btnStyle("#e0f2fe", "#0369a1")} onClick={() => applyBinary("-")}>−</button>

          <button style={btnStyle()} onClick={() => applyUnary("+/-", (x) => -x)}>±</button>
          <button style={btnStyle("#fff")} onClick={() => inputDigit("1")}>1</button>
          <button style={btnStyle("#fff")} onClick={() => inputDigit("2")}>2</button>
          <button style={btnStyle("#fff")} onClick={() => inputDigit("3")}>3</button>
          <button style={btnStyle("#fff")} onClick={() => inputDigit("0")}>0</button>
          <button style={btnStyle("#e0f2fe", "#0369a1")} onClick={() => applyBinary("+")}>+</button>

          <button style={btnStyle()} onClick={() => applyUnary("log2", Math.log2)}>log₂</button>
          <button style={btnStyle()} onClick={() => applyBinary("yroot")}>ʸ√x</button>
          <button style={btnStyle("#fff")} onClick={() => inputDigit(".")}>.</button>
          <button style={btnStyle()} onClick={() => applyUnary("|x|", Math.abs)}>|x|</button>
          <button
            style={{ ...btnStyle("#16a34a", "#ffffff"), gridColumn: "span 2" }}
            onClick={handleEquals}
          >
            =
          </button>
        </div>
      </div>
    </div>
  );
}
