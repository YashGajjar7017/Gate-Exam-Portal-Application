#!/usr/bin/env python3
"""
Predict GATE 2027 syllabus section, confidence, marks complexity, and
strict In-Syllabus / Out-of-Syllabus boundary status for any question text.
"""

import json
import re
import sys
from pathlib import Path

import numpy as np

from train_model import check_out_of_syllabus, vectorize_texts

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"


def predict_text(text: str):
    syllabus = json.loads((DATA_DIR / "syllabus_2027.json").read_text(encoding="utf-8"))
    artifacts = json.loads((DATA_DIR / "ml_model_artifacts.json").read_text(encoding="utf-8"))
    sections = syllabus["sections"]

    in_syl, oos_reason = check_out_of_syllabus(text, syllabus["outOfSyllabusRules"])

    vocab_list = artifacts["vocab"]
    vocab = {tok: i for i, tok in enumerate(vocab_list)}
    idf = np.array(artifacts["idf"], dtype=np.float64)
    classes = artifacts["classes"]
    class_titles = artifacts["classTitles"]

    X = vectorize_texts([text], vocab, idf, syllabus_sections=sections)

    nb_log_prior = np.array(artifacts["nbLogPrior"], dtype=np.float64)
    nb_log_prob = np.array(artifacts["nbLogProb"], dtype=np.float64)
    lr_W = np.array(artifacts["lrW"], dtype=np.float64)
    lr_b = np.array(artifacts["lrB"], dtype=np.float64)
    svm_W = np.array(artifacts.get("svmW", artifacts["lrW"]), dtype=np.float64)
    svm_b = np.array(artifacts.get("svmB", artifacts["lrB"]), dtype=np.float64)
    centroids = np.array(artifacts["centroids"], dtype=np.float64)

    nb_logits = (X @ nb_log_prob.T + nb_log_prior)[0]
    nb_logits -= nb_logits.max()
    nb_p = np.exp(nb_logits)
    nb_p /= nb_p.sum()

    lr_logits = (X @ lr_W.T + lr_b)[0]
    lr_logits -= lr_logits.max()
    lr_p = np.exp(lr_logits)
    lr_p /= lr_p.sum()

    svm_logits = ((X @ svm_W.T + svm_b) * 2.5)[0]
    svm_logits -= svm_logits.max()
    svm_p = np.exp(svm_logits)
    svm_p /= svm_p.sum()

    cos_sim = (X @ centroids.T)[0]
    cos_logits = cos_sim * 10.0
    cos_logits -= cos_logits.max()
    cos_p = np.exp(cos_logits)
    cos_p /= cos_p.sum()

    # Optional 6-Algorithm extensions (BaggedSubspaceRidge + 2-Layer MLP)
    if "ridgeW" in artifacts and "mlpW1" in artifacts and "svdVt" in artifacts:
        ridge_W = np.array(artifacts["ridgeW"], dtype=np.float64)
        ridge_b = np.array(artifacts["ridgeB"], dtype=np.float64)
        r_logits = (X @ ridge_W.T + ridge_b)[0]
        r_logits -= r_logits.max()
        ridge_p = np.exp(r_logits)
        ridge_p /= ridge_p.sum()

        vt = np.array(artifacts["svdVt"], dtype=np.float64)
        W1 = np.array(artifacts["mlpW1"], dtype=np.float64)
        b1 = np.array(artifacts["mlpB1"], dtype=np.float64)
        W2 = np.array(artifacts["mlpW2"], dtype=np.float64)
        b2 = np.array(artifacts["mlpB2"], dtype=np.float64)
        Z = np.asarray(X @ vt.T)
        h = np.maximum(0.0, Z @ W1 + b1)
        m_logits = (h @ W2 + b2)[0]
        m_logits -= m_logits.max()
        mlp_p = np.exp(m_logits)
        mlp_p /= mlp_p.sum()

        probs = 0.07 * nb_p + 0.26 * lr_p + 0.22 * svm_p + 0.22 * mlp_p + 0.15 * ridge_p + 0.08 * cos_p
    else:
        probs = 0.16 * nb_p + 0.38 * lr_p + 0.30 * svm_p + 0.16 * cos_p

    order = np.argsort(-probs)
    top_idx = int(order[0])
    max_cos = float(cos_sim.max())
    alpha_tokens = re.findall(r"[A-Za-z]{2,}", text)
    vocab_hits = int(X.nnz)

    if len(alpha_tokens) < 3 or vocab_hits < 3 or (max_cos < 0.06 and float(probs[top_idx]) < 0.34):
        in_syl = False
        oos_reason = "Random/non-question or insufficient GATE 2027 syllabus signal detected (Noise Gate)"
    elif in_syl and max_cos < 0.04:
        in_syl = False
        oos_reason = "Low semantic alignment with all 14 official GATE 2027 CS & GA syllabus sections"

    # Estimate expected marks (1m vs 2m) from question complexity cues
    word_cnt = len(text.split())
    predicted_marks = 2 if (word_cnt >= 32 or "rounded off" in text.lower() or "consider" in text.lower()) else 1

    top_predictions = [
        {
            "code": classes[int(i)],
            "title": class_titles.get(classes[int(i)], classes[int(i)]),
            "probability": round(float(probs[int(i)]), 4),
        }
        for i in order[:3]
    ]

    return {
        "inSyllabus": in_syl,
        "outOfSyllabusReason": oos_reason,
        "predictedCode": classes[top_idx],
        "predictedTitle": class_titles.get(classes[top_idx], classes[top_idx]),
        "predictedMarks": predicted_marks,
        "confidence": round(float(probs[top_idx]), 4),
        "syllabusSimilarity": round(max_cos, 4),
        "top3": top_predictions,
    }


if __name__ == "__main__":
    raw = sys.stdin.read().strip() if len(sys.argv) < 2 else " ".join(sys.argv[1:])
    if not raw:
        print(json.dumps({"error": "No input text provided"}))
        sys.exit(1)
    print(json.dumps(predict_text(raw)))
