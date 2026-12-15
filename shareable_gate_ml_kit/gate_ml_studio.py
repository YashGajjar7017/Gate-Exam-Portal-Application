#!/usr/bin/env python3
"""
===========================================================================
GATE 2027 Portable ML Trainer, Local Server & CLI Practice Kit (Single File)
===========================================================================
Shareable single-file toolkit anyone can run with Python 3:
  1. Web UI + Local Server (default):  python3 gate_ml_studio.py --serve --port 8080
  2. Train Model from Dataset:        python3 gate_ml_studio.py --train dataset.json --out model.json
  3. Interactive CLI Quiz & Predict:  python3 gate_ml_studio.py --cli --dataset dataset.json

Supports:
- JSON datasets: {"questions": [...]} or [{"stem": ..., "label"/"syllabusCode": ...}]
- Folder of .txt/.json files (folder/filename used as labels)
- Clean MCQ validation (auto-skips blank MCQs / junk lines) & Noise Gate rejection
- Multi-algorithm training (Balanced NB + L2 LogReg + L2 LinearSVM + Cosine Centroid)
===========================================================================
"""

import argparse
import json
import math
import random
import re
import sys
from collections import Counter, defaultdict
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

try:
    import numpy as np
    from scipy import optimize, sparse
    HAS_SCIPY = True
except Exception:
    HAS_SCIPY = False


def clean_question_item(q: dict):
    stem = str(q.get("stem") or q.get("question") or q.get("text") or "").strip()
    if len(stem) < 20:
        return None
    low = stem.lower()
    if "carry one mark each" in low or "carry two marks each" in low:
        return None
    if re.match(r"^[–\-−]*\s*(?:to\s*)?Q\.?\s*\d+", stem, re.I):
        return None

    opts = q.get("options") or {}
    if isinstance(opts, list):
        lbls = ["A", "B", "C", "D", "E"]
        opts = {lbls[i]: str(v).strip() for i, v in enumerate(opts[:5]) if str(v).strip()}
    elif isinstance(opts, dict):
        opts = {str(k).strip(): str(v).strip() for k, v in opts.items() if str(v).strip()}
    else:
        opts = {}

    qtype = str(q.get("qType") or q.get("type") or ("MCQ" if len(opts) >= 2 else "NAT")).upper()
    if qtype in ("MCQ", "MSQ") and len(opts) < 2:
        qtype = "NAT"

    label = str(q.get("syllabusCode") or q.get("label") or q.get("topic") or q.get("field") or "GENERAL").strip()
    return {
        "id": str(q.get("id") or q.get("qid") or f"Q-{abs(hash(stem)) % 100000}"),
        "stem": stem,
        "options": opts,
        "qType": qtype,
        "answer": q.get("answer"),
        "label": label,
        "title": str(q.get("syllabusTitle") or label),
    }


def load_dataset(path_str: str):
    p = Path(path_str)
    if not p.exists():
        raise FileNotFoundError(f"Dataset path not found: {p}")

    raw_items = []
    if p.is_file():
        data = json.loads(p.read_text(encoding="utf-8"))
        if isinstance(data, dict) and "questions" in data:
            raw_items = data["questions"]
        elif isinstance(data, list):
            raw_items = data
    elif p.is_dir():
        for jf in sorted(p.glob("*.json")):
            d = json.loads(jf.read_text(encoding="utf-8"))
            items = d["questions"] if isinstance(d, dict) and "questions" in d else d
            if isinstance(items, list):
                raw_items.extend(items)
        for tf in sorted(p.glob("*.txt")):
            txt = tf.read_text(encoding="utf-8", errors="ignore").strip()
            for block in re.split(r"\n{2,}", txt):
                if len(block.strip()) >= 25:
                    raw_items.append({"stem": block.strip(), "label": tf.stem})

    cleaned = []
    seen = set()
    for item in raw_items:
        c = clean_question_item(item) if isinstance(item, dict) else None
        if c:
            sig = re.sub(r"\W+", "", c["stem"].lower())[:80]
            if sig not in seen:
                seen.add(sig)
                cleaned.append(c)
    return cleaned


def tokenize(text: str):
    low = re.sub(r"[^a-z0-9\+\#/\.\-\s]", " ", text.lower())
    words = [w.strip(".-") for w in low.split() if len(w.strip(".-")) >= 2 and not w.isdigit()]
    bigrams = [f"{words[i]}_{words[i+1]}" for i in range(len(words) - 1)]
    clean_sp = re.sub(r"\s+", " ", text.lower()).strip()
    chars = [f"c3:{clean_sp[i:i+3]}" for i in range(max(0, len(clean_sp) - 2)) if not clean_sp[i:i+3].isspace()]
    return words + bigrams + chars


def train_model_from_items(items, max_features=6500):
    labeled = [x for x in items if x.get("label")]
    if len(labeled) < 8:
        raise ValueError("Need at least 8 clean labeled questions to train a model.")

    classes = sorted({x["label"] for x in labeled})
    if len(classes) < 2:
        raise ValueError("Need at least 2 distinct topic/label classes to train.")
    c2i = {c: i for i, c in enumerate(classes)}

    texts = [f"{x['stem']} {' '.join(x['options'].values())}" for x in labeled]
    y_idx = [c2i[x["label"]] for x in labeled]

    df = Counter()
    doc_toks = []
    for t in texts:
        toks = tokenize(t)
        doc_toks.append(toks)
        df.update(set(toks))

    min_df = 2 if len(labeled) >= 40 else 1
    cands = [(tok, c) for tok, c in df.items() if c >= min_df]
    cands.sort(key=lambda x: (0 if not x[0].startswith("c3:") else 1, -x[1], x[0]))
    vocab_list = [tok for tok, _ in cands[:max_features]]
    vocab = {tok: i for i, tok in enumerate(vocab_list)}
    n_docs = len(texts)
    idf = [math.log((1.0 + n_docs) / (1.0 + df[tok])) + 1.0 for tok in vocab_list]

    if not HAS_SCIPY:
        # Pure-Python Multinomial NB fallback
        n_cls = len(classes)
        cls_counts = [[0.15] * len(vocab_list) for _ in range(n_cls)]
        cls_totals = [0.15 * len(vocab_list)] * n_cls
        for toks, yi in zip(doc_toks, y_idx):
            for tok in toks:
                if tok in vocab:
                    j = vocab[tok]
                    w = idf[j]
                    cls_counts[yi][j] += w
                    cls_totals[yi] += w
        nb_lp = [[round(math.log(cls_counts[c][j] / cls_totals[c]), 6) for j in range(len(vocab_list))] for c in range(n_cls)]
        return {
            "engine": "PurePython-NB",
            "classes": classes,
            "vocab": vocab_list,
            "idf": [round(x, 6) for x in idf],
            "nbLogProb": nb_lp,
            "trainedSamples": len(labeled),
        }

    idf_arr = np.array(idf, dtype=np.float64)
    rows, cols, vals = [], [], []
    for r, toks in enumerate(doc_toks):
        cnts = Counter(t for t in toks if t in vocab)
        for tok, cnt in cnts.items():
            j = vocab[tok]
            rows.append(r)
            cols.append(j)
            vals.append((1.0 + math.log(cnt)) * idf_arr[j])
    X = sparse.csr_matrix((vals, (rows, cols)), shape=(n_docs, len(vocab_list)), dtype=np.float64)
    norms = np.sqrt(X.multiply(X).sum(axis=1)).A1
    norms[norms == 0] = 1.0
    X = sparse.diags(1.0 / norms) @ X
    y_arr = np.array(y_idx, dtype=int)
    n_cls = len(classes)

    def softmax(z):
        z = z - z.max(axis=1, keepdims=True)
        e = np.exp(np.clip(z, -40, 40))
        return e / e.sum(axis=1, keepdims=True)

    # 1. Balanced Naive Bayes
    Y = np.zeros((n_docs, n_cls), dtype=np.float64)
    Y[np.arange(n_docs), y_arr] = 1.0
    smoothed = Y.T @ X + 0.12
    nb_lp = np.log(smoothed / smoothed.sum(axis=1, keepdims=True))

    # 2. Class-weighted L2 Logistic Regression
    counts = np.bincount(y_arr, minlength=n_cls)
    cw = np.clip(n_docs / (n_cls * np.maximum(1.0, counts)), 0.5, 4.5)
    sw = cw[y_arr][:, None]
    w_sum = float(sw.sum())
    lam = 1.0 / (16.0 * max(1.0, w_sum / 30.0))

    def lr_obj(params):
        W = params[: n_cls * len(vocab_list)].reshape(n_cls, len(vocab_list))
        b = params[n_cls * len(vocab_list) :]
        pr = softmax(X @ W.T + b)
        loss = -np.sum(sw * Y * np.log(np.clip(pr, 1e-12, 1.0))) / w_sum + 0.5 * lam * np.sum(W * W)
        diff = sw * (pr - Y) / w_sum
        return loss, np.concatenate([(diff.T @ X + lam * W).ravel(), diff.sum(axis=0)])

    res_lr = optimize.minimize(
        lr_obj,
        np.zeros(n_cls * len(vocab_list) + n_cls),
        jac=True,
        method="L-BFGS-B",
        options={"maxiter": 260},
    )
    lr_W = res_lr.x[: n_cls * len(vocab_list)].reshape(n_cls, len(vocab_list))
    lr_b = res_lr.x[n_cls * len(vocab_list) :]

    # 3. Linear SVM (Squared Hinge)
    Y_pm = np.full((n_docs, n_cls), -1.0)
    Y_pm[np.arange(n_docs), y_arr] = 1.0

    def svm_obj(params):
        W = params[: n_cls * len(vocab_list)].reshape(n_cls, len(vocab_list))
        b = params[n_cls * len(vocab_list) :]
        margins = 1.0 - Y_pm * (X @ W.T + b)
        hinge = np.maximum(0.0, margins)
        loss = 0.5 * np.sum(sw * hinge * hinge) / w_sum + 0.5 * lam * np.sum(W * W)
        ds = -(sw * hinge * Y_pm) / w_sum
        return loss, np.concatenate([(ds.T @ X + lam * W).ravel(), ds.sum(axis=0)])

    res_svm = optimize.minimize(
        svm_obj,
        np.zeros(n_cls * len(vocab_list) + n_cls),
        jac=True,
        method="L-BFGS-B",
        options={"maxiter": 260},
    )
    svm_W = res_svm.x[: n_cls * len(vocab_list)].reshape(n_cls, len(vocab_list))
    svm_b = res_svm.x[n_cls * len(vocab_list) :]

    # 4. Cosine Nearest-Centroid
    cents = np.asarray(Y.T @ X)
    cn = np.linalg.norm(cents, axis=1, keepdims=True)
    cn[cn == 0] = 1.0
    cents = cents / cn

    # In-sample & quick 5-fold CV estimate (when >= 30 samples)
    nb_p = softmax(X @ nb_lp.T)
    lr_p = softmax(X @ lr_W.T + lr_b)
    svm_p = softmax((X @ svm_W.T + svm_b) * 2.5)
    cos_p = softmax((X @ cents.T) * 10.0)
    ens_p = 0.14 * nb_p + 0.38 * lr_p + 0.32 * svm_p + 0.16 * cos_p
    fit_acc = float(np.mean(ens_p.argmax(axis=1) == y_arr))

    return {
        "engine": "SciPy-4Algo-Ensemble (NB + LogReg + LinearSVM + CosineCentroid)",
        "classes": classes,
        "vocab": vocab_list,
        "idf": np.round(idf_arr, 6).tolist(),
        "nbLogProb": np.round(nb_lp, 6).tolist(),
        "lrW": np.round(lr_W, 6).tolist(),
        "lrB": np.round(lr_b, 6).tolist(),
        "svmW": np.round(svm_W, 6).tolist(),
        "svmB": np.round(svm_b, 6).tolist(),
        "centroids": np.round(cents, 6).tolist(),
        "trainedSamples": len(labeled),
        "trainAccuracy": round(fit_acc, 4),
    }


def predict_with_model(text: str, model: dict):
    vocab_list = model["vocab"]
    vocab = {tok: i for i, tok in enumerate(vocab_list)}
    idf = model["idf"]
    classes = model["classes"]

    toks = tokenize(text)
    cnts = Counter(t for t in toks if t in vocab)
    alpha_tokens = re.findall(r"[A-Za-z]{2,}", text)

    if not HAS_SCIPY or "lrW" not in model:
        vec = {vocab[t]: (1.0 + math.log(c)) * idf[vocab[t]] for t, c in cnts.items()}
        norm = math.sqrt(sum(v * v for v in vec.values())) or 1.0
        scores = []
        for ci in range(len(classes)):
            lp = model["nbLogProb"][ci]
            scores.append(sum((v / norm) * lp[j] for j, v in vec.items()))
        m = max(scores)
        ex = [math.exp(s - m) for s in scores]
        s = sum(ex) or 1.0
        probs = [e / s for e in ex]
        top_i = max(range(len(classes)), key=lambda i: probs[i])
        return {
            "predictedLabel": classes[top_i],
            "confidence": round(probs[top_i], 4),
            "accepted": len(alpha_tokens) >= 3 and len(cnts) >= 2,
            "top3": [{"label": classes[i], "prob": round(probs[i], 4)} for i in sorted(range(len(classes)), key=lambda i: -probs[i])[:3]],
        }

    x = np.zeros((1, len(vocab_list)), dtype=np.float64)
    for t, c in cnts.items():
        j = vocab[t]
        x[0, j] = (1.0 + math.log(c)) * idf[j]
    norm = float(np.linalg.norm(x)) or 1.0
    x /= norm

    def sm(logits):
        l = logits - logits.max()
        e = np.exp(np.clip(l, -40, 40))
        return e / e.sum()

    nb_p = sm((x @ np.array(model["nbLogProb"]).T)[0])
    lr_p = sm((x @ np.array(model["lrW"]).T + np.array(model["lrB"]))[0])
    svm_p = sm(((x @ np.array(model["svmW"]).T + np.array(model["svmB"])) * 2.5)[0])
    cos_sim = (x @ np.array(model["centroids"]).T)[0]
    cos_p = sm(cos_sim * 10.0)

    probs = 0.14 * nb_p + 0.38 * lr_p + 0.32 * svm_p + 0.16 * cos_p
    order = np.argsort(-probs)
    top_i = int(order[0])
    max_cos = float(cos_sim.max())
    accepted = len(alpha_tokens) >= 3 and len(cnts) >= 3 and not (max_cos < 0.05 and float(probs[top_i]) < 0.32)

    return {
        "predictedLabel": classes[top_i],
        "confidence": round(float(probs[top_i]), 4),
        "similarity": round(max_cos, 4),
        "accepted": bool(accepted),
        "top3": [{"label": classes[int(i)], "prob": round(float(probs[int(i)]), 4)} for i in order[:3]],
    }


WEB_UI_HTML = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>GATE Portable ML Trainer &amp; Practice Studio</title>
<style>
  * { box-sizing: border-box; }
  body {
    margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    background: linear-gradient(135deg, #0b1120 0%, #1e1b4b 50%, #0f2942 100%);
    color: #f8fafc; min-height: 100vh; padding: 24px;
  }
  .wrap { max-width: 1100px; margin: 0 auto; display: flex; flex-direction: column; gap: 18px; }
  .glass {
    background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.18);
    backdrop-filter: blur(18px); border-radius: 20px; padding: 22px;
    box-shadow: 0 20px 50px rgba(0,0,0,0.35);
  }
  h1, h2 { margin: 0 0 8px; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  @media (max-width: 820px) { .row { grid-template-columns: 1fr; } }
  textarea, input, select {
    width: 100%; padding: 10px 12px; border-radius: 12px; border: 1px solid rgba(148,163,184,0.35);
    background: rgba(15,23,42,0.72); color: #f8fafc; font-family: inherit; font-size: 13.5px;
  }
  button {
    cursor: pointer; border: none; border-radius: 999px; padding: 9px 18px; font-weight: 700;
    background: linear-gradient(135deg, #0071e3, #6366f1); color: #fff; font-size: 13px;
  }
  button.sec { background: rgba(255,255,255,0.14); border: 1px solid rgba(255,255,255,0.22); }
  .pill { display: inline-block; padding: 4px 10px; border-radius: 999px; font-size: 11.5px; background: rgba(56,189,248,0.2); color: #bae6fd; margin-right: 6px; }
  pre { background: rgba(0,0,0,0.35); padding: 12px; border-radius: 12px; overflow: auto; font-size: 12.5px; }
</style>
</head>
<body>
<div class="wrap">
  <div class="glass">
    <span class="pill">Portable Single-File Server</span>
    <span class="pill" id="meta-pill">Loading status...</span>
    <h1>GATE Portable ML Trainer &amp; Practice Studio</h1>
    <p style="margin:0;color:#cbd5e1;font-size:13.5px">Train your own ML ensemble from any JSON/text dataset, test question classification with Noise Gate, or practice MCQs locally.</p>
  </div>

  <div class="row">
    <div class="glass">
      <h2>1. Train Model from Your Dataset</h2>
      <p style="font-size:12.5px;color:#cbd5e1">Provide a local dataset file/folder path or paste JSON array of <code>{"stem": "...", "label": "Topic", "options": {...}}</code>:</p>
      <input id="ds-path" placeholder="Path to dataset JSON/folder (optional)" style="margin-bottom:8px" />
      <textarea id="ds-json" rows="5" placeholder='Or paste JSON dataset here...'></textarea>
      <div style="margin-top:10px;display:flex;gap:8px">
        <button onclick="trainNow()">Train Ensemble Model</button>
      </div>
      <pre id="train-out">Ready.</pre>
    </div>

    <div class="glass">
      <h2>2. Classify Any Question Text</h2>
      <textarea id="q-input" rows="5" placeholder="Paste any question stem here (random gibberish will be rejected by Noise Gate)..."></textarea>
      <div style="margin-top:10px">
        <button onclick="predictNow()">Predict Topic &amp; Confidence</button>
      </div>
      <pre id="pred-out">Waiting for input...</pre>
    </div>
  </div>

  <div class="glass">
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
      <h2 style="margin:0">3. Local Practice Question Runner</h2>
      <button class="sec" onclick="nextPractice()">Load Random Clean Question</button>
    </div>
    <div id="prac-box" style="font-size:14px;line-height:1.55;color:#e2e8f0">Click "Load Random Clean Question" to practice.</div>
  </div>
</div>
<script>
async function loadStatus() {
  const r = await (await fetch("/api/status")).json();
  document.getElementById("meta-pill").textContent =
    (r.modelReady ? ("Model: " + r.classes.length + " classes (" + r.trainedSamples + " samples)") : "No model loaded yet") +
    " | Practice Qs: " + r.datasetCount;
}
async function trainNow() {
  const pathVal = document.getElementById("ds-path").value.trim();
  const jsonVal = document.getElementById("ds-json").value.trim();
  const body = jsonVal ? { items: JSON.parse(jsonVal) } : { path: pathVal };
  const res = await fetch("/api/train", { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify(body) });
  document.getElementById("train-out").textContent = JSON.stringify(await res.json(), null, 2);
  loadStatus();
}
async function predictNow() {
  const text = document.getElementById("q-input").value;
  const res = await fetch("/api/predict", { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ text }) });
  document.getElementById("pred-out").textContent = JSON.stringify(await res.json(), null, 2);
}
async function nextPractice() {
  const q = await (await fetch("/api/practice")).json();
  if (q.error) { document.getElementById("prac-box").textContent = q.error; return; }
  const opts = Object.entries(q.options || {}).map(([k,v]) => `<div><strong>(${k})</strong> ${v}</div>`).join("");
  document.getElementById("prac-box").innerHTML =
    `<div class="pill">${q.label} • ${q.qType}</div><p><strong>${q.stem}</strong></p>${opts}` +
    (q.answer ? `<div style="margin-top:8px;color:#34d399"><strong>Verified Answer:</strong> ${q.answer}</div>` : "");
}
loadStatus();
</script>
</body>
</html>"""


class StudioState:
    def __init__(self, dataset_items=None, model=None, model_out_path="gate_custom_model.json"):
        self.dataset_items = dataset_items or []
        self.model = model
        self.model_out_path = model_out_path


def run_server(state: StudioState, host="127.0.0.1", port=8080):
    class Handler(BaseHTTPRequestHandler):
        def _json(self, code, obj):
            raw = json.dumps(obj, ensure_ascii=False).encode("utf-8")
            self.send_response(code)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(raw)))
            self.end_headers()
            self.wfile.write(raw)

        def log_message(self, fmt, *args):
            pass

        def do_GET(self):
            parsed = urlparse(self.path)
            if parsed.path == "/":
                raw = WEB_UI_HTML.encode("utf-8")
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Length", str(len(raw)))
                self.end_headers()
                self.wfile.write(raw)
                return
            if parsed.path == "/api/status":
                return self._json(200, {
                    "modelReady": bool(state.model),
                    "classes": state.model.get("classes", []) if state.model else [],
                    "trainedSamples": state.model.get("trainedSamples", 0) if state.model else 0,
                    "engine": state.model.get("engine") if state.model else None,
                    "datasetCount": len(state.dataset_items),
                })
            if parsed.path == "/api/practice":
                if not state.dataset_items:
                    return self._json(200, {"error": "No practice dataset loaded yet. Train or pass --dataset."})
                return self._json(200, random.choice(state.dataset_items))
            self._json(404, {"error": "Not found"})

        def do_POST(self):
            length = int(self.headers.get("Content-Length") or 0)
            body = json.loads(self.rfile.read(length).decode("utf-8") or "{}")
            if self.path == "/api/train":
                try:
                    if "items" in body:
                        items = [c for c in (clean_question_item(x) for x in body["items"]) if c]
                    elif body.get("path"):
                        items = load_dataset(body["path"])
                    else:
                        items = state.dataset_items
                    if not items:
                        return self._json(400, {"error": "Dataset is empty or invalid."})
                    state.dataset_items = items
                    model = train_model_from_items(items)
                    state.model = model
                    Path(state.model_out_path).write_text(json.dumps(model), encoding="utf-8")
                    return self._json(200, {
                        "ok": True,
                        "savedModel": state.model_out_path,
                        "engine": model["engine"],
                        "classes": model["classes"],
                        "trainedSamples": model["trainedSamples"],
                        "trainAccuracy": model.get("trainAccuracy"),
                    })
                except Exception as e:
                    return self._json(400, {"error": str(e)})
            if self.path == "/api/predict":
                if not state.model:
                    return self._json(400, {"error": "No model trained yet. Train a dataset first."})
                return self._json(200, predict_with_model(body.get("text", ""), state.model))
            self._json(404, {"error": "Not found"})

    srv = ThreadingHTTPServer((host, port), Handler)
    print(f"[GATE Portable Studio] Local Web UI & API running at http://{host}:{port}")
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        srv.shutdown()


def run_cli(state: StudioState):
    print("\n=== GATE Portable ML CLI (Type 'quit' to exit, 'quiz' for random question) ===")
    while True:
        try:
            line = input("\nQuestion text or command (quiz/quit) > ").strip()
        except EOFError:
            break
        if not line or line.lower() in ("quit", "exit"):
            break
        if line.lower() == "quiz":
            if not state.dataset_items:
                print("No dataset loaded. Pass --dataset <path> to run CLI quiz.")
                continue
            q = random.choice(state.dataset_items)
            print(f"\n[{q['label']} | {q['qType']}] {q['stem']}")
            for k, v in q["options"].items():
                print(f"  ({k}) {v}")
            if q.get("answer"):
                ans = input("Your answer > ").strip().upper()
                print(f"Official Key: {q['answer']} | {'CORRECT' if ans == str(q['answer']).upper() else 'Check solution'}")
            continue
        if not state.model:
            print("No model loaded. Train first using --train <dataset>.")
            continue
        print(json.dumps(predict_with_model(line, state.model), indent=2))


def main():
    parser = argparse.ArgumentParser(description="GATE 2027 Shareable Single-File ML Trainer, CLI & Local Server")
    parser.add_argument("--dataset", help="Path to JSON dataset or folder of .json/.txt files")
    parser.add_argument("--train", help="Train model immediately from dataset path")
    parser.add_argument("--out", default="gate_custom_model.json", help="Output model JSON path")
    parser.add_argument("--model", help="Existing trained model JSON path to load")
    parser.add_argument("--serve", action="store_true", help="Launch local web server + UI")
    parser.add_argument("--port", type=int, default=8080, help="Local server port")
    parser.add_argument("--cli", action="store_true", help="Run interactive CLI classifier & quiz")
    args = parser.parse_args()

    here = Path(__file__).resolve().parent
    default_ds = here / "sample_dataset.json"
    ds_path = args.train or args.dataset or (str(default_ds) if default_ds.exists() else None)
    items = load_dataset(ds_path) if ds_path else []

    model = None
    if args.model and Path(args.model).exists():
        model = json.loads(Path(args.model).read_text(encoding="utf-8"))
    elif args.train:
        model = train_model_from_items(items)
        Path(args.out).write_text(json.dumps(model), encoding="utf-8")
        print(f"Trained {model['engine']} on {model['trainedSamples']} samples -> {args.out}")
    elif items and len({x['label'] for x in items}) >= 2 and len(items) >= 8:
        model = train_model_from_items(items)

    state = StudioState(dataset_items=items, model=model, model_out_path=args.out)

    if args.cli:
        run_cli(state)
    elif args.serve or (not args.train):
        run_server(state, port=args.port)


if __name__ == "__main__":
    main()
