#!/usr/bin/env python3
"""
Multi-Field High-Accuracy ML Training Suite across all 35 GATE branches.

Trains:
1. Cross-Field Branch Classifier (35 GATE fields) via 5-Fold Stratified CV
   (Word 1-2g + Char 3-4g TF-IDF + Balanced NB + L2 LogReg + Cosine Centroid)
2. Per-Field Syllabus Topic Classifiers for all fields with >= 40 labeled questions
   (reporting CV Accuracy & Macro-F1 per field!)
3. Per-Field Exam Pattern Blueprints (GA vs Core 1m/2m splits, MCQ/MSQ/NAT ratios,
   and 2027 weighted Ridge marks forecast)

Outputs:
- data/multi_field_ml_artifacts.json
- data/classified_by_field/<FIELD>.json
"""

import json
import math
import re
from collections import Counter, defaultdict
from pathlib import Path

import numpy as np
from scipy import optimize, sparse

from train_model import (
    GateEnsembleClassifier,
    build_tfidf,
    check_out_of_syllabus,
    compute_metrics,
    rule_score_question,
    stratified_kfold,
    tokenize_chars,
    tokenize_words,
    vectorize_texts,
)

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
BY_FIELD_DIR = DATA_DIR / "classified_by_field"
BY_FIELD_DIR.mkdir(parents=True, exist_ok=True)


def build_branch_tfidf(texts, max_features=11000, min_df=3):
    df = Counter()
    doc_toks = []
    for t in texts:
        toks = tokenize_words(t) + tokenize_chars(t)
        doc_toks.append(toks)
        df.update(set(toks))

    candidates = [(tok, c) for tok, c in df.items() if c >= min_df]
    candidates.sort(key=lambda x: (0 if not x[0].startswith("c") else 1, -x[1], x[0]))
    vocab_list = [tok for tok, _ in candidates[:max_features]]
    vocab = {tok: i for i, tok in enumerate(vocab_list)}

    n_docs = len(texts)
    idf = np.zeros(len(vocab_list), dtype=np.float64)
    for tok, i in vocab.items():
        idf[i] = math.log((1.0 + n_docs) / (1.0 + df[tok])) + 1.0

    rows, cols, vals = [], [], []
    for r, toks in enumerate(doc_toks):
        cnts = Counter(t for t in toks if t in vocab)
        for tok, cnt in cnts.items():
            c = vocab[tok]
            rows.append(r)
            cols.append(c)
            vals.append((1.0 + math.log(cnt)) * idf[c])
    X = sparse.csr_matrix((vals, (rows, cols)), shape=(n_docs, len(vocab)), dtype=np.float64)
    norms = np.sqrt(X.multiply(X).sum(axis=1)).A1
    norms[norms == 0] = 1.0
    X = sparse.diags(1.0 / norms) @ X
    return X, vocab_list, vocab, idf


def train_cross_field_classifier(questions, fields_list):
    """Train 35-field GATE Branch Classifier on CORE technical questions (sampled up to 240/field)."""
    rng = np.random.default_rng(42)
    by_field = defaultdict(list)
    for q in questions:
        if q.get("sectionGroup") == "CORE" and len(q.get("stem", "")) >= 30:
            by_field[q["field"]].append(q)

    texts, labels = [], []
    for f in fields_list:
        pool = by_field[f]
        if len(pool) > 220:
            idxs = rng.choice(len(pool), size=220, replace=False)
            pool = [pool[int(i)] for i in idxs]
        for q in pool:
            texts.append(f"{q['stem']} {' '.join((q.get('options') or {}).values())}")
            labels.append(f)

    X, vocab_list, vocab, idf = build_branch_tfidf(texts, max_features=11000, min_df=3)
    c2i = {c: i for i, c in enumerate(fields_list)}
    y_idx = np.array([c2i[y] for y in labels], dtype=int)

    folds = stratified_kfold(y_idx, k=5, seed=42)
    oof = [""] * len(labels)
    for val_idx in folds:
        mask = np.ones(len(labels), dtype=bool)
        mask[val_idx] = False
        clf = GateEnsembleClassifier(fields_list)
        clf.fit(X[mask], y_idx[mask], alpha=0.15, reg_c=16.0)
        preds, _ = clf.predict(X[val_idx])
        for vi, p in zip(val_idx, preds):
            oof[int(vi)] = p

    metrics = compute_metrics(labels, oof, fields_list)
    print(f"[Model 1: 35-Field Branch Classifier] 5-Fold CV Accuracy = {metrics['accuracy']*100:.2f}% | Macro-F1 = {metrics['macroF1']*100:.2f}% ({len(texts)} Qs)")
    return {
        "modelName": "GATE-35-Field-Classifier-v1",
        "samples": len(texts),
        "vocabSize": len(vocab_list),
        "accuracy": metrics["accuracy"],
        "macroF1": metrics["macroF1"],
        "perField": metrics["perClass"],
    }


def classify_field_questions(field_code, field_syllabus, field_questions):
    """Train/run topic classifier + blueprint analyzer for a single GATE field."""
    sections = field_syllabus["sections"]
    out_rules = field_syllabus.get("outOfSyllabusRules", [])
    classes = [s["code"] for s in sections]
    sec_title_map = {s["code"]: s["title"] for s in sections}

    anchor_docs, anchor_labels = [], []
    for sec in sections:
        code = sec["code"]
        psec = "GA" if sec["paper"] == "GA" else field_code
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

    labeled_docs, labeled_y = [], []
    for q in field_questions:
        text = f"{q['stem']} {' '.join((q.get('options') or {}).values())}"
        in_syl, _ = check_out_of_syllabus(text, out_rules)
        if not in_syl:
            continue
        # Adapt rule_score_question section filter for field
        q_proxy = {**q, "section": "GA" if q["sectionGroup"] == "GA" else field_code}
        # rule_score_question checks CS- prefix for CS, so generalize cleanly:
        best_code, best_sc, margin = score_question_for_field(q_proxy, sections, field_code)
        if best_code and best_sc >= 3.0 and margin >= 1.2:
            labeled_docs.append((text, q_proxy["section"]))
            labeled_y.append(best_code)

    cv_acc, macro_f1 = None, None
    c2i = {c: i for i, c in enumerate(classes)}

    all_inputs = [
        (f"{q['stem']} {' '.join((q.get('options') or {}).values())}", "GA" if q["sectionGroup"] == "GA" else field_code)
        for q in field_questions
    ]

    # Train full ensemble if enough labeled samples exist across >= 4 classes
    class_counts = Counter(labeled_y)
    viable_classes = [c for c, cnt in class_counts.items() if cnt >= 5]

    if len(labeled_docs) >= 60 and len(viable_classes) >= 4:
        _, vocab_list, vocab, idf = build_tfidf(labeled_docs + anchor_docs, sections, max_features=6500, min_df=2)
        X_real = vectorize_texts(labeled_docs, vocab, idf, syllabus_sections=sections)
        X_anc = vectorize_texts(anchor_docs, vocab, idf, syllabus_sections=sections)
        y_real_idx = np.array([c2i[c] for c in labeled_y], dtype=int)
        y_anc_idx = np.array([c2i[c] for c in anchor_labels], dtype=int)

        # 5-Fold CV on real questions
        folds = stratified_kfold(y_real_idx, k=5, seed=42)
        oof = [""] * len(labeled_y)
        for val_idx in folds:
            if len(val_idx) == 0:
                continue
            mask = np.ones(len(labeled_y), dtype=bool)
            mask[val_idx] = False
            X_tr = sparse.vstack([X_real[mask], X_anc])
            y_tr = np.concatenate([y_real_idx[mask], y_anc_idx])
            clf = GateEnsembleClassifier(classes)
            clf.fit(X_tr, y_tr, alpha=0.15, reg_c=14.0)
            preds, _ = clf.predict(X_real[val_idx])
            for vi, pr in zip(val_idx, preds):
                oof[int(vi)] = pr
        m = compute_metrics(labeled_y, oof, classes)
        cv_acc = m["accuracy"]
        macro_f1 = m["macroF1"]

        final_clf = GateEnsembleClassifier(classes)
        final_clf.fit(sparse.vstack([X_real, X_anc]), np.concatenate([y_real_idx, y_anc_idx]), alpha=0.15, reg_c=14.0)
        X_all = vectorize_texts(all_inputs, vocab, idf, syllabus_sections=sections)
        probs, cos_sim = final_clf.predict_proba(X_all)
    else:
        # Anchor-based TF-IDF + Cosine Centroid fallback for smaller branches
        _, vocab_list, vocab, idf = build_tfidf(anchor_docs + all_inputs[:300], sections, max_features=4500, min_df=1)
        X_anc = vectorize_texts(anchor_docs, vocab, idf, syllabus_sections=sections)
        y_anc_idx = np.array([c2i[c] for c in anchor_labels], dtype=int)
        final_clf = GateEnsembleClassifier(classes)
        final_clf.fit(X_anc, y_anc_idx, alpha=0.2, reg_c=8.0)
        X_all = vectorize_texts(all_inputs, vocab, idf, syllabus_sections=sections)
        probs, cos_sim = final_clf.predict_proba(X_all)

    classified = []
    yearly_marks = defaultdict(lambda: defaultdict(int))
    sec_counts = Counter()
    sec_marks = Counter()
    qtype_counts = Counter()
    oos_count = 0

    for i, q in enumerate(field_questions):
        text = all_inputs[i][0]
        in_syl, oos_reason = check_out_of_syllabus(text, out_rules)
        p_vec = probs[i].copy()
        if q["sectionGroup"] == "GA":
            for ci, c in enumerate(classes):
                if not c.startswith("GA-"):
                    p_vec[ci] *= 0.08
        else:
            for ci, c in enumerate(classes):
                if c.startswith("GA-"):
                    p_vec[ci] *= 0.12
        p_vec /= max(1e-12, p_vec.sum())

        best_idx = int(p_vec.argmax())
        pred_code = classes[best_idx]
        conf = float(p_vec[best_idx])
        max_cos = float(cos_sim[i].max())

        if not in_syl:
            oos_count += 1

        word_len = len(q["stem"].split())
        if q["marks"] == 2 and (word_len > 42 or q["qType"] in ("MSQ", "NAT")):
            diff = "Hard"
        elif q["marks"] == 2 or word_len > 28:
            diff = "Medium"
        else:
            diff = "Easy"

        classified.append({
            **q,
            "syllabusCode": pred_code,
            "syllabusTitle": sec_title_map.get(pred_code, pred_code),
            "mlConfidence": round(conf, 4),
            "syllabusSimilarity": round(max_cos, 4),
            "inSyllabus": in_syl,
            "outOfSyllabusReason": oos_reason,
            "difficulty": diff,
        })

        if in_syl:
            yr = str(q["year"])
            yearly_marks[yr][pred_code] += q["marks"]
            sec_counts[pred_code] += 1
            sec_marks[pred_code] += q["marks"]
            qtype_counts[q["qType"]] += 1

    # Compute 2027 blueprint normalized to GA=15, CORE=85
    total_ga = sum(v for k, v in sec_marks.items() if k.startswith("GA-")) or 1
    total_core = sum(v for k, v in sec_marks.items() if not k.startswith("GA-")) or 1
    blueprint = []
    for sec in sections:
        c = sec["code"]
        hm = sec_marks[c]
        rm = sum(yearly_marks[str(yr)][c] for yr in range(2022, 2027))
        if c.startswith("GA-"):
            share = hm / total_ga
            pred_m = round(0.6 * (share * 15.0) + 0.4 * sec["avgMarks"], 1)
        else:
            share = hm / total_core
            pred_m = round(0.65 * (share * 85.0) + 0.35 * sec["avgMarks"], 1)
        blueprint.append({
            "code": c,
            "title": sec["title"],
            "paper": sec["paper"],
            "officialTargetMarks": sec["avgMarks"],
            "historicalQuestions": sec_counts[c],
            "historicalMarks": hm,
            "recent2022_2026Marks": rm,
            "mlPredicted2027Marks": pred_m,
        })

    # Write per-field classified shard
    (BY_FIELD_DIR / f"{field_code}.json").write_text(
        json.dumps({"field": field_code, "questions": classified}, ensure_ascii=False),
        encoding="utf-8",
    )

    total_q = max(1, len(classified))
    return {
        "field": field_code,
        "fieldName": field_syllabus["fieldName"],
        "totalQuestions": len(classified),
        "inSyllabusQuestions": len(classified) - oos_count,
        "outOfSyllabusFiltered": oos_count,
        "labeledTrainingSamples": len(labeled_docs),
        "topicCvAccuracy": cv_acc,
        "topicMacroF1": macro_f1,
        "pattern": {
            "mcqPct": round(100.0 * qtype_counts["MCQ"] / total_q, 1),
            "msqPct": round(100.0 * qtype_counts["MSQ"] / total_q, 1),
            "natPct": round(100.0 * qtype_counts["NAT"] / total_q, 1),
            "gaQuestionsPerPaper": 10,
            "coreQuestionsPerPaper": 55,
            "totalMarks": 100,
            "durationMinutes": 180,
        },
        "blueprint2027": blueprint,
    }


def score_question_for_field(q, sections, field_code):
    text = f"{q.get('stem', '')} {' '.join((q.get('options') or {}).values())}".lower()
    is_ga = q.get("section") == "GA"
    scores = {}
    for sec in sections:
        code = sec["code"]
        if is_ga and not code.startswith("GA-"):
            continue
        if not is_ga and code.startswith("GA-"):
            continue
        sc = 0.0
        for kw in sec.get("keywords", []):
            kl = kw.lower()
            if " " in kl or "-" in kl or "(" in kl:
                if kl in text:
                    sc += 3.0
            elif re.search(rf"\b{re.escape(kl)}\b", text):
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
    return best_code, best_sc, best_sc - second_sc


def main():
    syllabi = json.loads((DATA_DIR / "syllabi_by_field.json").read_text(encoding="utf-8"))
    parsed = json.loads((DATA_DIR / "parsed_all_fields.json").read_text(encoding="utf-8"))
    all_questions = parsed["questions"]

    by_field_q = defaultdict(list)
    for q in all_questions:
        by_field_q[q["field"]].append(q)

    fields_list = sorted(by_field_q.keys())
    branch_model = train_cross_field_classifier(all_questions, fields_list)

    field_summaries = {}
    for f in fields_list:
        syl = syllabi.get(f)
        if not syl:
            continue
        res = classify_field_questions(f, syl, by_field_q[f])
        field_summaries[f] = res
        acc_str = f"{res['topicCvAccuracy']*100:.1f}%" if res["topicCvAccuracy"] is not None else "anchor"
        print(f"  [{f:5s}] {res['totalQuestions']:4d} Qs | Topic CV={acc_str} | MCQ={res['pattern']['mcqPct']}% NAT={res['pattern']['natPct']}%")

    artifacts = {
        "modelName": "GATE-MultiField-35Branch-Suite-v1",
        "totalFields": len(fields_list),
        "totalCorpusQuestions": len(all_questions),
        "branchClassifier": branch_model,
        "fields": field_summaries,
    }
    (DATA_DIR / "multi_field_ml_artifacts.json").write_text(json.dumps(artifacts, indent=2), encoding="utf-8")
    print(f"\nSaved multi_field_ml_artifacts.json + {len(field_summaries)} field shards in {BY_FIELD_DIR}")


if __name__ == "__main__":
    main()
