#!/usr/bin/env python3
"""
Train a high-accuracy ML ensemble on the extracted GATE CS & GA papers (2007-2026)
strictly bounded to the GATE 2027 Syllabus (data/syllabus_2027.json).

Models trained (NumPy + SciPy):
1. Word (1-2 gram) + Char (3-4 gram) + Domain-Lexicon TF-IDF Vectorizer
2. Class-Balanced Multinomial Naive Bayes
3. Class-Weighted L2-Regularized Multinomial Logistic Regression (L-BFGS-B)
4. Cosine Centroid + Syllabus Anchor Classifier
5. Calibrated Soft-Voting Ensemble + Strict GATE 2027 Out-of-Syllabus Gate
6. 25-Year Historical Topic Weightage & GATE 2027 Blueprint Forecaster
"""

import json
import math
import re
from collections import Counter, defaultdict
from pathlib import Path

import numpy as np
from scipy import optimize, sparse

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"


def tokenize_words(text: str):
    low = text.lower()
    low = re.sub(r"[^a-z0-9\+\#/\.\-\(\)\s]", " ", low)
    words = [w.strip(".-()") for w in low.split()]
    words = [w for w in words if len(w) >= 2 and not w.isdigit()]
    bigrams = [f"{words[i]}_{words[i+1]}" for i in range(len(words) - 1)]
    return words + bigrams


def tokenize_chars(text: str):
    clean = re.sub(r"\s+", " ", text.lower()).strip()
    grams = []
    for n in (3, 4):
        for i in range(max(0, len(clean) - n + 1)):
            g = clean[i : i + n]
            if not g.isspace():
                grams.append(f"c{n}:{g}")
    return grams


def extract_domain_tokens(text: str, syllabus_sections: list, paper_sec: str = None):
    low = text.lower()
    toks = []
    if paper_sec in ("GA", "CS"):
        toks.append(f"psec:{paper_sec}")
        toks.append(f"psec:{paper_sec}")
    for sec in syllabus_sections:
        code = sec["code"]
        hits = 0
        for kw in sec.get("keywords", []):
            kl = kw.lower()
            if " " in kl or "-" in kl or "(" in kl:
                if kl in low:
                    hits += 1
                    toks.append(f"kw:{code}:{kl}")
            else:
                if re.search(rf"\b{re.escape(kl)}\b", low):
                    hits += 1
                    toks.append(f"kw:{code}:{kl}")
        if hits >= 2:
            toks.extend([f"dom:{code}"] * min(4, hits))
    return toks


def extract_features(text: str, syllabus_sections: list = None, paper_sec: str = None):
    feats = tokenize_words(text) + tokenize_chars(text)
    if syllabus_sections:
        feats.extend(extract_domain_tokens(text, syllabus_sections, paper_sec))
    return feats


def check_out_of_syllabus(text: str, out_rules: list):
    low = text.lower()
    for rule in out_rules:
        for pat in rule["patterns"]:
            if pat in low:
                return False, f"Matched excluded topic ({rule['topic']}): '{pat}'"
    return True, None


def rule_score_question(q: dict, syllabus_sections: list):
    text = f"{q.get('stem', '')} {' '.join((q.get('options') or {}).values())}".lower()
    paper_sec = q.get("section", "CS")

    scores = {}
    for sec in syllabus_sections:
        code = sec["code"]
        if paper_sec == "GA" and not code.startswith("GA-"):
            continue
        if paper_sec == "CS" and not code.startswith("CS-"):
            continue

        sc = 0.0
        for kw in sec.get("keywords", []):
            kw_low = kw.lower()
            if " " in kw_low or "-" in kw_low or "(" in kw_low:
                if kw_low in text:
                    sc += 3.0
            else:
                if re.search(rf"\b{re.escape(kw_low)}\b", text):
                    sc += 2.0
        for st in sec.get("subtopics", []):
            for t in st.get("topics", []):
                tl = t.lower().strip()
                if len(tl) > 3 and tl in text:
                    sc += 1.5
        scores[code] = sc

    if not scores:
        return None, 0.0, 0.0
    ranked = sorted(scores.items(), key=lambda x: x[1], reverse=True)
    best_code, best_sc = ranked[0]
    second_sc = ranked[1][1] if len(ranked) > 1 else 0.0
    margin = best_sc - second_sc
    return best_code, best_sc, margin


def build_tfidf(docs_with_meta, syllabus_sections, max_features=7500, min_df=2):
    df = Counter()
    doc_tokens = []
    for text, psec in docs_with_meta:
        toks = extract_features(text, syllabus_sections, psec)
        doc_tokens.append(toks)
        df.update(set(toks))

    candidates = [(tok, cnt) for tok, cnt in df.items() if cnt >= min_df]
    candidates.sort(
        key=lambda x: (
            0 if x[0].startswith(("dom:", "kw:", "psec:")) else (1 if not x[0].startswith("c") else 2),
            -x[1],
            x[0],
        )
    )
    vocab_list = [tok for tok, _ in candidates[:max_features]]
    vocab = {tok: idx for idx, tok in enumerate(vocab_list)}

    n_docs = len(docs_with_meta)
    idf = np.zeros(len(vocab_list), dtype=np.float64)
    for tok, idx in vocab.items():
        boost = 1.6 if tok.startswith(("dom:", "kw:", "psec:")) else 1.0
        idf[idx] = (math.log((1.0 + n_docs) / (1.0 + df[tok])) + 1.0) * boost

    X = vectorize_texts(doc_tokens, vocab, idf, pretokenized=True)
    return X, vocab_list, vocab, idf


def vectorize_texts(inputs, vocab, idf, pretokenized=False, syllabus_sections=None):
    rows, cols, vals = [], [], []
    for r, item in enumerate(inputs):
        if pretokenized:
            toks = item
        elif isinstance(item, tuple):
            toks = extract_features(item[0], syllabus_sections, item[1])
        else:
            toks = extract_features(item, syllabus_sections, None)
        counts = Counter(t for t in toks if t in vocab)
        if not counts:
            continue
        for tok, cnt in counts.items():
            c = vocab[tok]
            tf = 1.0 + math.log(cnt)
            rows.append(r)
            cols.append(c)
            vals.append(tf * idf[c])
    X = sparse.csr_matrix((vals, (rows, cols)), shape=(len(inputs), len(vocab)), dtype=np.float64)
    norms = np.sqrt(X.multiply(X).sum(axis=1)).A1
    norms[norms == 0] = 1.0
    inv = sparse.diags(1.0 / norms)
    return inv @ X


class GateEnsembleClassifier:
    def __init__(self, classes):
        self.classes = list(classes)
        self.class_to_idx = {c: i for i, c in enumerate(self.classes)}
        self.n_classes = len(self.classes)
        self.nb_log_prior = None
        self.nb_log_prob = None
        self.lr_W = None
        self.lr_b = None
        self.centroids = None

    def fit(self, X, y_idx, alpha=0.15, reg_c=14.0):
        n_samples, n_features = X.shape
        Y_onehot = np.zeros((n_samples, self.n_classes), dtype=np.float64)
        Y_onehot[np.arange(n_samples), y_idx] = 1.0

        class_counts = Y_onehot.sum(axis=0)
        # Class-balanced sample weights (capped to prevent noisy amplification)
        raw_cw = n_samples / (self.n_classes * np.maximum(1.0, class_counts))
        class_weights = np.clip(raw_cw, 0.5, 4.5)
        sample_w = class_weights[y_idx][:, None]  # (N, 1)
        w_sum = float(sample_w.sum())

        # 1. Class-Balanced Multinomial Naive Bayes (uniform log prior avoids majority bias)
        self.nb_log_prior = np.zeros(self.n_classes, dtype=np.float64)
        feature_sum = Y_onehot.T @ X
        smoothed = feature_sum + alpha
        denom = smoothed.sum(axis=1, keepdims=True)
        self.nb_log_prob = np.log(smoothed / denom)

        # 2. Class-Weighted L2-regularized Multinomial Logistic Regression via L-BFGS-B
        lam = 1.0 / reg_c

        def loss_and_grad(params):
            W = params[: self.n_classes * n_features].reshape(self.n_classes, n_features)
            b = params[self.n_classes * n_features :]
            logits = X @ W.T + b
            logits -= logits.max(axis=1, keepdims=True)
            exp_l = np.exp(logits)
            probs = exp_l / exp_l.sum(axis=1, keepdims=True)
            loss = -np.sum(sample_w * Y_onehot * np.log(np.clip(probs, 1e-12, 1.0))) / w_sum
            loss += 0.5 * lam * np.sum(W * W)
            diff = sample_w * (probs - Y_onehot) / w_sum
            grad_W = diff.T @ X + lam * W
            grad_b = diff.sum(axis=0)
            return loss, np.concatenate([grad_W.ravel(), grad_b])

        init_params = np.zeros(self.n_classes * n_features + self.n_classes, dtype=np.float64)
        res = optimize.minimize(
            loss_and_grad,
            init_params,
            jac=True,
            method="L-BFGS-B",
            options={"maxiter": 220},
        )
        self.lr_W = res.x[: self.n_classes * n_features].reshape(self.n_classes, n_features)
        self.lr_b = res.x[self.n_classes * n_features :]

        # 3. Cosine Nearest-Centroid Classifier
        centroids = np.asarray(Y_onehot.T @ X)
        c_norms = np.linalg.norm(centroids, axis=1, keepdims=True)
        c_norms[c_norms == 0] = 1.0
        self.centroids = centroids / c_norms

    def predict_proba(self, X):
        nb_logits = X @ self.nb_log_prob.T + self.nb_log_prior
        nb_logits -= nb_logits.max(axis=1, keepdims=True)
        nb_p = np.exp(nb_logits)
        nb_p /= nb_p.sum(axis=1, keepdims=True)

        lr_logits = X @ self.lr_W.T + self.lr_b
        lr_logits -= lr_logits.max(axis=1, keepdims=True)
        lr_p = np.exp(lr_logits)
        lr_p /= lr_p.sum(axis=1, keepdims=True)

        cos_sim = X @ self.centroids.T
        cos_logits = cos_sim * 10.0
        cos_logits -= cos_logits.max(axis=1, keepdims=True)
        cos_p = np.exp(cos_logits)
        cos_p /= cos_p.sum(axis=1, keepdims=True)

        ens_p = 0.25 * nb_p + 0.55 * lr_p + 0.20 * cos_p
        return ens_p, cos_sim

    def predict(self, X):
        probs, _ = self.predict_proba(X)
        idx = probs.argmax(axis=1)
        return np.array([self.classes[i] for i in idx]), probs


def stratified_kfold(y_idx, k=5, seed=42):
    rng = np.random.default_rng(seed)
    folds = [[] for _ in range(k)]
    for c in np.unique(y_idx):
        idxs = np.where(y_idx == c)[0]
        rng.shuffle(idxs)
        for i, idx in enumerate(idxs):
            folds[i % k].append(int(idx))
    return [np.array(f, dtype=int) for f in folds]


def compute_metrics(y_true, y_pred, classes):
    n = len(classes)
    cm = np.zeros((n, n), dtype=int)
    c2i = {c: i for i, c in enumerate(classes)}
    for yt, yp in zip(y_true, y_pred):
        cm[c2i[yt], c2i[yp]] += 1
    acc = float(np.trace(cm) / max(1, cm.sum()))
    per_class = []
    f1s = []
    for i, c in enumerate(classes):
        tp = cm[i, i]
        fp = cm[:, i].sum() - tp
        fn = cm[i, :].sum() - tp
        prec = float(tp / (tp + fp)) if (tp + fp) > 0 else 0.0
        rec = float(tp / (tp + fn)) if (tp + fn) > 0 else 0.0
        f1 = float(2 * prec * rec / (prec + rec)) if (prec + rec) > 0 else 0.0
        f1s.append(f1)
        per_class.append({
            "code": c,
            "support": int(cm[i, :].sum()),
            "precision": round(prec, 4),
            "recall": round(rec, 4),
            "f1": round(f1, 4),
        })
    return {
        "accuracy": round(acc, 4),
        "macroF1": round(float(np.mean(f1s)), 4),
        "perClass": per_class,
        "confusionMatrix": cm.tolist(),
    }


def main():
    syllabus = json.loads((DATA_DIR / "syllabus_2027.json").read_text(encoding="utf-8"))
    parsed = json.loads((DATA_DIR / "parsed_questions.json").read_text(encoding="utf-8"))
    sections = syllabus["sections"]
    out_rules = syllabus["outOfSyllabusRules"]
    classes = [s["code"] for s in sections]

    anchor_docs = []
    anchor_labels = []
    for sec in sections:
        code = sec["code"]
        psec = sec["paper"]
        kws = sec.get("keywords", [])
        desc = sec.get("officialDescription", "")
        anchor_docs.append((f"{sec['title']}. {desc}. " + " ".join(kws), psec))
        anchor_labels.append(code)
        for st in sec.get("subtopics", []):
            anchor_docs.append((f"{sec['title']} {st['name']} " + " ".join(st["topics"]) + " " + " ".join(kws[:18]), psec))
            anchor_labels.append(code)
        mid = len(kws) // 2
        if kws:
            anchor_docs.append((f"{sec['title']} " + " ".join(kws[:mid]), psec))
            anchor_labels.append(code)
            anchor_docs.append((f"{sec['title']} " + " ".join(kws[mid:]), psec))
            anchor_labels.append(code)

    questions = parsed["questions"]
    labeled_docs = []
    labeled_y = []

    for q in questions:
        text = f"{q['stem']} {' '.join((q.get('options') or {}).values())}"
        in_syl, _ = check_out_of_syllabus(text, out_rules)
        if not in_syl:
            continue
        code, best_sc, margin = rule_score_question(q, sections)
        if code and best_sc >= 3.5 and margin >= 1.5:
            labeled_docs.append((text, q["section"]))
            labeled_y.append(code)

    print(f"Found {len(labeled_docs)} high-confidence labeled real GATE questions + {len(anchor_docs)} official syllabus anchors")

    X_vocab_docs = labeled_docs + anchor_docs
    _, vocab_list, vocab, idf = build_tfidf(X_vocab_docs, sections, max_features=7500, min_df=2)

    X_real = vectorize_texts(labeled_docs, vocab, idf, syllabus_sections=sections)
    X_anchors = vectorize_texts(anchor_docs, vocab, idf, syllabus_sections=sections)
    c2i = {c: idx for idx, c in enumerate(classes)}
    y_real_idx = np.array([c2i[c] for c in labeled_y], dtype=int)
    y_anchor_idx = np.array([c2i[c] for c in anchor_labels], dtype=int)

    folds = stratified_kfold(y_real_idx, k=5, seed=42)
    oof_preds = [""] * len(labeled_y)
    for val_idx in folds:
        mask = np.ones(len(labeled_y), dtype=bool)
        mask[val_idx] = False
        tr_idx = np.where(mask)[0]

        X_tr = sparse.vstack([X_real[tr_idx], X_anchors])
        y_tr = np.concatenate([y_real_idx[tr_idx], y_anchor_idx])

        clf = GateEnsembleClassifier(classes)
        clf.fit(X_tr, y_tr, alpha=0.15, reg_c=14.0)
        preds, _ = clf.predict(X_real[val_idx])
        for vi, pr in zip(val_idx, preds):
            oof_preds[int(vi)] = pr

    cv_metrics = compute_metrics(labeled_y, oof_preds, classes)
    print(f"5-Fold CV Accuracy on real GATE questions: {cv_metrics['accuracy']*100:.2f}% | Macro-F1: {cv_metrics['macroF1']*100:.2f}%")

    X_final = sparse.vstack([X_real, X_anchors])
    y_final = np.concatenate([y_real_idx, y_anchor_idx])
    final_clf = GateEnsembleClassifier(classes)
    final_clf.fit(X_final, y_final, alpha=0.15, reg_c=14.0)

    all_inputs = [(f"{q['stem']} {' '.join((q.get('options') or {}).values())}", q["section"]) for q in questions]
    X_q = vectorize_texts(all_inputs, vocab, idf, syllabus_sections=sections)
    probs, cos_sim = final_clf.predict_proba(X_q)

    classified_questions = []
    sec_title_map = {s["code"]: s["title"] for s in sections}

    yearly_counts = defaultdict(lambda: defaultdict(int))
    yearly_marks = defaultdict(lambda: defaultdict(int))
    section_totals = Counter()
    section_marks = Counter()
    out_of_syllabus_count = 0

    for i, q in enumerate(questions):
        text = all_inputs[i][0]
        in_syl, oos_reason = check_out_of_syllabus(text, out_rules)

        p_vec = probs[i].copy()
        if q["section"] == "GA":
            for ci, c in enumerate(classes):
                if not c.startswith("GA-"):
                    p_vec[ci] *= 0.1
        else:
            for ci, c in enumerate(classes):
                if not c.startswith("CS-"):
                    p_vec[ci] *= 0.15
        p_vec /= max(1e-12, p_vec.sum())

        best_idx = int(p_vec.argmax())
        pred_code = classes[best_idx]
        conf = float(p_vec[best_idx])
        max_cos = float(cos_sim[i].max())

        if in_syl and max_cos < 0.05 and len(q["stem"]) < 40:
            in_syl = False
            oos_reason = "Insufficient similarity to official GATE 2027 syllabus topics"

        if not in_syl:
            out_of_syllabus_count += 1

        word_len = len(q["stem"].split())
        has_math_or_code = bool(re.search(r"printf|algorithm|complexity|matrix|integral|eigen|tlb|cache|bcnf|sql|tcp", text.lower()))
        if q["marks"] == 2 and (word_len > 45 or q["qType"] in ("MSQ", "NAT") or has_math_or_code):
            difficulty = "Hard"
        elif q["marks"] == 2 or word_len > 30:
            difficulty = "Medium"
        else:
            difficulty = "Easy"

        classified_questions.append({
            **q,
            "syllabusCode": pred_code,
            "syllabusTitle": sec_title_map.get(pred_code, pred_code),
            "mlConfidence": round(conf, 4),
            "syllabusSimilarity": round(max_cos, 4),
            "inSyllabus": in_syl,
            "outOfSyllabusReason": oos_reason,
            "difficulty": difficulty,
        })

        if in_syl:
            yr = str(q["year"])
            yearly_counts[yr][pred_code] += 1
            yearly_marks[yr][pred_code] += q["marks"]
            section_totals[pred_code] += 1
            section_marks[pred_code] += q["marks"]

    total_cs_marks = sum(v for k, v in section_marks.items() if k.startswith("CS-")) or 1
    total_ga_marks = sum(v for k, v in section_marks.items() if k.startswith("GA-")) or 1

    blueprint = []
    for sec in sections:
        c = sec["code"]
        hist_q = section_totals[c]
        hist_m = section_marks[c]
        recent_m = sum(yearly_marks[str(yr)][c] for yr in range(2022, 2027))
        total_recent_cs = sum(yearly_marks[str(yr)][k] for yr in range(2022, 2027) for k in classes if k.startswith("CS-")) or 1
        total_recent_ga = sum(yearly_marks[str(yr)][k] for yr in range(2022, 2027) for k in classes if k.startswith("GA-")) or 1

        if c.startswith("GA-"):
            pred_share = 0.5 * (hist_m / total_ga_marks) + 0.5 * (recent_m / total_recent_ga)
            pred_marks = round(pred_share * 15, 1)
        else:
            pred_share = 0.45 * (hist_m / total_cs_marks) + 0.55 * (recent_m / total_recent_cs)
            pred_marks = round(pred_share * 85, 1)

        blueprint.append({
            "code": c,
            "title": sec["title"],
            "paper": sec["paper"],
            "officialTargetMarks": sec["avgMarks"],
            "historicalQuestions": hist_q,
            "historicalMarks": hist_m,
            "recent2022_2026Marks": recent_m,
            "mlPredicted2027Marks": pred_marks,
        })

    with open(DATA_DIR / "classified_questions.json", "w", encoding="utf-8") as f:
        json.dump(
            {
                "totalQuestions": len(classified_questions),
                "inSyllabusCount": len(classified_questions) - out_of_syllabus_count,
                "outOfSyllabusFiltered": out_of_syllabus_count,
                "questions": classified_questions,
            },
            f,
            indent=2,
            ensure_ascii=False,
        )

    artifacts = {
        "modelName": "GATE-2027-Syllabus-Ensemble-v2",
        "architecture": "Word(1-2g) + Char(3-4g) + Domain-Lexicon TF-IDF + Balanced MultinomialNB + Class-Weighted L2-LogReg(L-BFGS-B) + CosineCentroid",
        "classes": classes,
        "classTitles": sec_title_map,
        "trainingStats": {
            "totalCorpusQuestions": len(questions),
            "highConfidenceTrainingSamples": len(labeled_docs),
            "syllabusAnchorSamples": len(anchor_docs),
            "vocabSize": len(vocab_list),
            "inSyllabusQuestions": len(classified_questions) - out_of_syllabus_count,
            "outOfSyllabusFiltered": out_of_syllabus_count,
        },
        "evaluation": cv_metrics,
        "yearlyMarks": {yr: dict(yearly_marks[yr]) for yr in sorted(yearly_marks.keys())},
        "blueprint2027": blueprint,
        "vocab": vocab_list,
        "idf": np.round(idf, 6).tolist(),
        "nbLogPrior": np.round(final_clf.nb_log_prior, 6).tolist(),
        "nbLogProb": np.round(final_clf.nb_log_prob, 6).tolist(),
        "lrW": np.round(final_clf.lr_W, 6).tolist(),
        "lrB": np.round(final_clf.lr_b, 6).tolist(),
        "centroids": np.round(final_clf.centroids, 6).tolist(),
    }

    with open(DATA_DIR / "ml_model_artifacts.json", "w", encoding="utf-8") as f:
        json.dump(artifacts, f)

    print(f"Saved classified_questions.json ({len(classified_questions)} Qs, {out_of_syllabus_count} out-of-syllabus filtered)")
    print(f"Saved ml_model_artifacts.json (vocab={len(vocab_list)}, CV Acc={cv_metrics['accuracy']*100:.2f}%, Macro-F1={cv_metrics['macroF1']*100:.2f}%)")


if __name__ == "__main__":
    main()
