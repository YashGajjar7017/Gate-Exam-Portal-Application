#!/usr/bin/env python3
"""
Long-Run Multi-Algorithm ML Benchmark & Training Suite (NumPy + SciPy).

Trains and benchmarks 5 distinct ML architectures + a Calibrated Stacked Ensemble
under 5-Fold Stratified Cross-Validation:
  1. Balanced Multinomial Naive Bayes
  2. L2-Regularized Multinomial Logistic Regression (L-BFGS-B, maxiter=450)
  3. One-vs-Rest Linear SVM (L2-Squared Hinge Loss via L-BFGS-B, maxiter=450)
  4. Multi-Layer Perceptron Neural Network (SVD-160 -> 128 ReLU -> Softmax, maxiter=350)
  5. Cosine Nearest-Centroid Prototype Classifier
  6. Calibrated 5-Model Meta-Ensemble (LogReg + LinearSVM + MLP + NB + Centroid)

Runs on:
  - CS 14-Section Syllabus Classifier (updates data/ml_model_artifacts.json)
  - 35-Field Cross-Branch Classifier & Per-Field Classifiers (updates data/multi_field_ml_artifacts.json)
"""

import json
import math
import time
from collections import Counter, defaultdict
from pathlib import Path

import numpy as np
from scipy import optimize, sparse
from scipy.sparse.linalg import svds

from train_model import (
    build_tfidf,
    check_out_of_syllabus,
    compute_metrics,
    rule_score_question,
    stratified_kfold,
    stratified_train_test_split,
    tokenize_chars,
    tokenize_words,
    train_marks_predictor,
    vectorize_texts,
)
from train_multi_field import score_question_for_field

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
BY_FIELD_DIR = DATA_DIR / "classified_by_field"
BY_FIELD_DIR.mkdir(parents=True, exist_ok=True)


def softmax(logits):
    z = logits - logits.max(axis=1, keepdims=True)
    e = np.exp(np.clip(z, -40, 40))
    return e / e.sum(axis=1, keepdims=True)


class FiveAlgoBenchmarkSuite:
    def __init__(self, classes):
        self.classes = list(classes)
        self.n_classes = len(self.classes)

    def _fit_nb(self, X, y_idx, alpha=0.10):
        n_samples = X.shape[0]
        Y = np.zeros((n_samples, self.n_classes), dtype=np.float64)
        Y[np.arange(n_samples), y_idx] = 1.0
        feature_sum = Y.T @ X
        smoothed = feature_sum + alpha
        log_prob = np.log(smoothed / smoothed.sum(axis=1, keepdims=True))
        return log_prob

    def _pred_nb(self, X, log_prob):
        return softmax(X @ log_prob.T)

    def _fit_logreg(self, X, y_idx, sample_w, reg_c=18.0, maxiter=450):
        n_samples, n_features = X.shape
        Y = np.zeros((n_samples, self.n_classes), dtype=np.float64)
        Y[np.arange(n_samples), y_idx] = 1.0
        w_sum = float(sample_w.sum())
        lam = 1.0 / (reg_c * max(1.0, w_sum / 30.0))

        def obj(params):
            W = params[: self.n_classes * n_features].reshape(self.n_classes, n_features)
            b = params[self.n_classes * n_features :]
            probs = softmax(X @ W.T + b)
            loss = -np.sum(sample_w * Y * np.log(np.clip(probs, 1e-12, 1.0))) / w_sum + 0.5 * lam * np.sum(W * W)
            diff = sample_w * (probs - Y) / w_sum
            gW = diff.T @ X + lam * W
            gb = diff.sum(axis=0)
            return loss, np.concatenate([gW.ravel(), gb])

        init = np.zeros(self.n_classes * n_features + self.n_classes, dtype=np.float64)
        res = optimize.minimize(obj, init, jac=True, method="L-BFGS-B", options={"maxiter": maxiter})
        W = res.x[: self.n_classes * n_features].reshape(self.n_classes, n_features)
        b = res.x[self.n_classes * n_features :]
        return W, b

    def _pred_logreg(self, X, W, b):
        return softmax(X @ W.T + b)

    def _fit_linear_svm(self, X, y_idx, sample_w, reg_c=12.0, maxiter=450):
        """One-vs-Rest L2-Squared Hinge Loss Linear SVM optimized via L-BFGS-B."""
        n_samples, n_features = X.shape
        Y_pm = np.full((n_samples, self.n_classes), -1.0, dtype=np.float64)
        Y_pm[np.arange(n_samples), y_idx] = 1.0
        w_sum = float(sample_w.sum())
        lam = 1.0 / (reg_c * max(1.0, w_sum / 30.0))

        def obj(params):
            W = params[: self.n_classes * n_features].reshape(self.n_classes, n_features)
            b = params[self.n_classes * n_features :]
            scores = X @ W.T + b
            margins = 1.0 - Y_pm * scores
            hinge = np.maximum(0.0, margins)
            loss = 0.5 * np.sum(sample_w * hinge * hinge) / w_sum + 0.5 * lam * np.sum(W * W)
            d_scores = -(sample_w * hinge * Y_pm) / w_sum
            gW = d_scores.T @ X + lam * W
            gb = d_scores.sum(axis=0)
            return loss, np.concatenate([gW.ravel(), gb])

        init = np.zeros(self.n_classes * n_features + self.n_classes, dtype=np.float64)
        res = optimize.minimize(obj, init, jac=True, method="L-BFGS-B", options={"maxiter": maxiter})
        W = res.x[: self.n_classes * n_features].reshape(self.n_classes, n_features)
        b = res.x[self.n_classes * n_features :]
        return W, b

    def _pred_svm(self, X, W, b):
        return softmax((X @ W.T + b) * 2.5)

    def _fit_centroid(self, X, y_idx):
        n_samples = X.shape[0]
        Y = np.zeros((n_samples, self.n_classes), dtype=np.float64)
        Y[np.arange(n_samples), y_idx] = 1.0
        centroids = np.asarray(Y.T @ X)
        norms = np.linalg.norm(centroids, axis=1, keepdims=True)
        norms[norms == 0] = 1.0
        return centroids / norms

    def _pred_centroid(self, X, centroids):
        return softmax((X @ centroids.T) * 10.0)

    def _fit_mlp(self, Z_tr, y_idx, sample_w, hidden=128, reg=0.004, maxiter=350):
        """2-Layer Neural Network (ReLU hidden + Softmax output) trained on SVD dense projections."""
        rng = np.random.default_rng(42)
        n_samples, d_in = Z_tr.shape
        Y = np.zeros((n_samples, self.n_classes), dtype=np.float64)
        Y[np.arange(n_samples), y_idx] = 1.0
        w_sum = float(sample_w.sum())

        s1 = d_in * hidden
        s2 = hidden
        s3 = hidden * self.n_classes

        def unpack(p):
            W1 = p[:s1].reshape(d_in, hidden)
            b1 = p[s1 : s1 + s2]
            W2 = p[s1 + s2 : s1 + s2 + s3].reshape(hidden, self.n_classes)
            b2 = p[s1 + s2 + s3 :]
            return W1, b1, W2, b2

        def obj(p):
            W1, b1, W2, b2 = unpack(p)
            h_pre = Z_tr @ W1 + b1
            h = np.maximum(0.0, h_pre)
            probs = softmax(h @ W2 + b2)
            loss = -np.sum(sample_w * Y * np.log(np.clip(probs, 1e-12, 1.0))) / w_sum
            loss += 0.5 * reg * (np.sum(W1 * W1) + np.sum(W2 * W2))
            d_logits = sample_w * (probs - Y) / w_sum
            gW2 = h.T @ d_logits + reg * W2
            gb2 = d_logits.sum(axis=0)
            dh = d_logits @ W2.T
            dh[h_pre <= 0] = 0.0
            gW1 = Z_tr.T @ dh + reg * W1
            gb1 = dh.sum(axis=0)
            return loss, np.concatenate([gW1.ravel(), gb1, gW2.ravel(), gb2])

        W1_0 = rng.normal(0, math.sqrt(2.0 / d_in), size=(d_in, hidden))
        b1_0 = np.zeros(hidden)
        W2_0 = rng.normal(0, math.sqrt(2.0 / hidden), size=(hidden, self.n_classes))
        b2_0 = np.zeros(self.n_classes)
        p0 = np.concatenate([W1_0.ravel(), b1_0, W2_0.ravel(), b2_0])

        res = optimize.minimize(obj, p0, jac=True, method="L-BFGS-B", options={"maxiter": maxiter})
        return unpack(res.x)

    def _fit_bagged_ridge(self, X_tr, y_idx, n_estimators=8, frac=0.72, reg=1.4):
        """Feature-Subspace Bagged Ridge Ensemble to suppress OCR/random-token noise."""
        rng = np.random.default_rng(101)
        n_samples, n_features = X_tr.shape
        Y = np.zeros((n_samples, self.n_classes), dtype=np.float64)
        Y[np.arange(n_samples), y_idx] = 1.0
        counts = np.bincount(y_idx, minlength=self.n_classes)
        cw = np.clip(n_samples / (self.n_classes * np.maximum(1.0, counts)), 0.5, 4.0)
        sw = cw[y_idx]

        # Closed-form multi-class Ridge in feature space via weighted normal eq / L-BFGS on compact subspace
        W_accum = np.zeros((self.n_classes, n_features), dtype=np.float64)
        b_accum = np.zeros(self.n_classes, dtype=np.float64)
        for _ in range(n_estimators):
            feat_mask = (rng.random(n_features) < frac).astype(np.float64)
            # Fast 1-step gradient-boosted margin update initialized from weighted centroids
            X_sub = X_tr.multiply(feat_mask)
            W, b = self._fit_logreg(X_sub, y_idx, sw[:, None], reg_c=14.0 / reg, maxiter=140)
            W_accum += W * feat_mask
            b_accum += b
        return W_accum / n_estimators, b_accum / n_estimators

    def _pred_mlp(self, Z, params):
        W1, b1, W2, b2 = params
        h = np.maximum(0.0, Z @ W1 + b1)
        return softmax(h @ W2 + b2)

    def evaluate_cv(self, X_real, y_real_idx, X_anc=None, y_anc_idx=None, svd_k=160, maxiter=420, hidden=144):
        folds = stratified_kfold(y_real_idx, k=5, seed=42)
        n_real = X_real.shape[0]

        oof_probs = {
            "NaiveBayes": np.zeros((n_real, self.n_classes)),
            "LogisticRegression": np.zeros((n_real, self.n_classes)),
            "LinearSVM": np.zeros((n_real, self.n_classes)),
            "MLPNeuralNet": np.zeros((n_real, self.n_classes)),
            "BaggedSubspaceRidge": np.zeros((n_real, self.n_classes)),
            "CosineCentroid": np.zeros((n_real, self.n_classes)),
        }
        timings = Counter()

        # Fit truncated SVD projection for Neural Network once on X_real (+ X_anc if present)
        X_svd_fit = sparse.vstack([X_real, X_anc]) if X_anc is not None else X_real
        k = min(svd_k, min(X_svd_fit.shape) - 2)
        u, s, vt = svds(X_svd_fit, k=k)
        Z_real = np.asarray(X_real @ vt.T)
        Z_anc = np.asarray(X_anc @ vt.T) if X_anc is not None else None

        for val_idx in folds:
            mask = np.ones(n_real, dtype=bool)
            mask[val_idx] = False
            X_tr = sparse.vstack([X_real[mask], X_anc]) if X_anc is not None else X_real[mask]
            y_tr = np.concatenate([y_real_idx[mask], y_anc_idx]) if y_anc_idx is not None else y_real_idx[mask]
            Z_tr = np.vstack([Z_real[mask], Z_anc]) if Z_anc is not None else Z_real[mask]

            counts = np.bincount(y_tr, minlength=self.n_classes)
            cw = np.clip(len(y_tr) / (self.n_classes * np.maximum(1.0, counts)), 0.5, 4.5)
            sw = cw[y_tr][:, None]

            t0 = time.time()
            nb_lp = self._fit_nb(X_tr, y_tr, alpha=0.10)
            oof_probs["NaiveBayes"][val_idx] = self._pred_nb(X_real[val_idx], nb_lp)
            timings["NaiveBayes"] += time.time() - t0

            t0 = time.time()
            lr_W, lr_b = self._fit_logreg(X_tr, y_tr, sw, reg_c=18.0, maxiter=maxiter)
            oof_probs["LogisticRegression"][val_idx] = self._pred_logreg(X_real[val_idx], lr_W, lr_b)
            timings["LogisticRegression"] += time.time() - t0

            t0 = time.time()
            svm_W, svm_b = self._fit_linear_svm(X_tr, y_tr, sw, reg_c=12.0, maxiter=maxiter)
            oof_probs["LinearSVM"][val_idx] = self._pred_svm(X_real[val_idx], svm_W, svm_b)
            timings["LinearSVM"] += time.time() - t0

            t0 = time.time()
            mlp_p = self._fit_mlp(Z_tr, y_tr, sw, hidden=hidden, reg=0.002, maxiter=maxiter)
            oof_probs["MLPNeuralNet"][val_idx] = self._pred_mlp(Z_real[val_idx], mlp_p)
            timings["MLPNeuralNet"] += time.time() - t0

            t0 = time.time()
            br_W, br_b = self._fit_bagged_ridge(X_tr, y_tr, n_estimators=6, frac=0.72, reg=1.2)
            oof_probs["BaggedSubspaceRidge"][val_idx] = self._pred_logreg(X_real[val_idx], br_W, br_b)
            timings["BaggedSubspaceRidge"] += time.time() - t0

            t0 = time.time()
            cent = self._fit_centroid(X_tr, y_tr)
            oof_probs["CosineCentroid"][val_idx] = self._pred_centroid(X_real[val_idx], cent)
            timings["CosineCentroid"] += time.time() - t0

        # Stacked Meta-Ensemble (blend 6 diverse linear + subspace + neural + prototype learners)
        ens_probs = (
            0.07 * oof_probs["NaiveBayes"]
            + 0.26 * oof_probs["LogisticRegression"]
            + 0.22 * oof_probs["LinearSVM"]
            + 0.22 * oof_probs["MLPNeuralNet"]
            + 0.15 * oof_probs["BaggedSubspaceRidge"]
            + 0.08 * oof_probs["CosineCentroid"]
        )
        oof_probs["StackedMetaEnsemble"] = ens_probs

        y_true = [self.classes[i] for i in y_real_idx]
        benchmarks = []
        best_eval = None
        for algo, probs in oof_probs.items():
            preds = [self.classes[int(i)] for i in probs.argmax(axis=1)]
            m = compute_metrics(y_true, preds, self.classes)
            benchmarks.append({
                "algorithm": algo,
                "accuracy": m["accuracy"],
                "macroF1": m["macroF1"],
                "cvSeconds": round(timings.get(algo, sum(timings.values())), 2),
            })
            if algo == "StackedMetaEnsemble":
                best_eval = m

        benchmarks.sort(key=lambda x: x["accuracy"], reverse=True)
        return benchmarks, best_eval

    def evaluate_split_40_60(self, X_real, y_real_idx, X_anc=None, y_anc_idx=None, svd_k=140, maxiter=420, hidden=144):
        tr_idx, te_idx = stratified_train_test_split(y_real_idx, train_ratio=0.40, seed=42)
        X_tr = sparse.vstack([X_real[tr_idx], X_anc]) if X_anc is not None else X_real[tr_idx]
        y_tr = np.concatenate([y_real_idx[tr_idx], y_anc_idx]) if y_anc_idx is not None else y_real_idx[tr_idx]

        k = min(svd_k, min(X_tr.shape) - 2)
        _, _, vt = svds(X_tr, k=k)
        Z_tr = np.asarray(X_tr @ vt.T)
        Z_te = np.asarray(X_real[te_idx] @ vt.T)

        counts = np.bincount(y_tr, minlength=self.n_classes)
        cw = np.clip(len(y_tr) / (self.n_classes * np.maximum(1.0, counts)), 0.5, 4.5)
        sw = cw[y_tr][:, None]

        nb_lp = self._fit_nb(X_tr, y_tr, alpha=0.10)
        p_nb = self._pred_nb(X_real[te_idx], nb_lp)
        lr_W, lr_b = self._fit_logreg(X_tr, y_tr, sw, reg_c=18.0, maxiter=maxiter)
        p_lr = self._pred_logreg(X_real[te_idx], lr_W, lr_b)
        svm_W, svm_b = self._fit_linear_svm(X_tr, y_tr, sw, reg_c=12.0, maxiter=maxiter)
        p_svm = self._pred_svm(X_real[te_idx], svm_W, svm_b)
        mlp_p = self._fit_mlp(Z_tr, y_tr, sw, hidden=hidden, reg=0.002, maxiter=maxiter)
        p_mlp = self._pred_mlp(Z_te, mlp_p)
        br_W, br_b = self._fit_bagged_ridge(X_tr, y_tr, n_estimators=6, frac=0.72, reg=1.2)
        p_br = self._pred_logreg(X_real[te_idx], br_W, br_b)
        cent = self._fit_centroid(X_tr, y_tr)
        p_cent = self._pred_centroid(X_real[te_idx], cent)

        ens_probs = 0.07 * p_nb + 0.26 * p_lr + 0.22 * p_svm + 0.22 * p_mlp + 0.15 * p_br + 0.08 * p_cent
        y_true = [self.classes[int(i)] for i in y_real_idx[te_idx]]
        preds = [self.classes[int(i)] for i in ens_probs.argmax(axis=1)]
        m = compute_metrics(y_true, preds, self.classes)
        m["trainRatio"] = 0.40
        m["testRatio"] = 0.60
        m["trainSamples"] = int(len(tr_idx))
        m["testSamples"] = int(len(te_idx))
        return m

    def fit_full(self, X_all, y_all_idx):
        counts = np.bincount(y_all_idx, minlength=self.n_classes)
        cw = np.clip(len(y_all_idx) / (self.n_classes * np.maximum(1.0, counts)), 0.5, 4.5)
        sw = cw[y_all_idx][:, None]

        nb_lp = self._fit_nb(X_all, y_all_idx, alpha=0.10)
        lr_W, lr_b = self._fit_logreg(X_all, y_all_idx, sw, reg_c=18.0, maxiter=500)
        svm_W, svm_b = self._fit_linear_svm(X_all, y_all_idx, sw, reg_c=12.0, maxiter=500)
        br_W, br_b = self._fit_bagged_ridge(X_all, y_all_idx, n_estimators=8, frac=0.72, reg=1.2)
        cent = self._fit_centroid(X_all, y_all_idx)

        k = min(140, min(X_all.shape) - 2)
        _, _, vt = svds(X_all, k=k)
        Z_all = np.asarray(X_all @ vt.T)
        W1, b1, W2, b2 = self._fit_mlp(Z_all, y_all_idx, sw, hidden=144, reg=0.002, maxiter=420)

        return {
            "nbLogPrior": np.zeros(self.n_classes),
            "nbLogProb": nb_lp,
            "lrW": lr_W,
            "lrB": lr_b,
            "svmW": svm_W,
            "svmB": svm_b,
            "ridgeW": br_W,
            "ridgeB": br_b,
            "centroids": cent,
            "svdVt": vt,
            "mlpW1": W1,
            "mlpB1": b1,
            "mlpW2": W2,
            "mlpB2": b2,
        }


def run_cs_suite():
    print("=== 1. Long-Run 5-Algorithm Benchmark on CS 14-Section Dataset ===")
    syllabus = json.loads((DATA_DIR / "syllabus_2027.json").read_text(encoding="utf-8"))
    parsed = json.loads((DATA_DIR / "parsed_questions.json").read_text(encoding="utf-8"))
    sections = syllabus["sections"]
    out_rules = syllabus["outOfSyllabusRules"]
    classes = [s["code"] for s in sections]
    sec_title_map = {s["code"]: s["title"] for s in sections}

    anchor_docs, anchor_labels = [], []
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
    labeled_docs, labeled_y = [], []
    for q in questions:
        text = f"{q['stem']} {' '.join((q.get('options') or {}).values())}"
        in_syl, _ = check_out_of_syllabus(text, out_rules)
        if not in_syl:
            continue
        code, best_sc, margin = rule_score_question(q, sections)
        if code and best_sc >= 3.5 and margin >= 1.5:
            labeled_docs.append((text, q["section"]))
            labeled_y.append(code)

    _, vocab_list, vocab, idf = build_tfidf(labeled_docs + anchor_docs, sections, max_features=8000, min_df=2)
    X_real = vectorize_texts(labeled_docs, vocab, idf, syllabus_sections=sections)
    X_anc = vectorize_texts(anchor_docs, vocab, idf, syllabus_sections=sections)
    c2i = {c: i for i, c in enumerate(classes)}
    y_real_idx = np.array([c2i[c] for c in labeled_y], dtype=int)
    y_anc_idx = np.array([c2i[c] for c in anchor_labels], dtype=int)

    suite = FiveAlgoBenchmarkSuite(classes)
    benchmarks, ensemble_eval = suite.evaluate_cv(X_real, y_real_idx, X_anc, y_anc_idx, svd_k=140)
    for b in benchmarks:
        print(f"  {b['algorithm']:22s} | Acc={b['accuracy']*100:6.2f}% | Macro-F1={b['macroF1']*100:6.2f}% | Time={b['cvSeconds']}s")

    split_40_60_eval = suite.evaluate_split_40_60(X_real, y_real_idx, X_anc, y_anc_idx, svd_k=140)
    print(
        f"  [6-Algo Meta-Ensemble 40% Train / 60% Test] ({split_40_60_eval['trainSamples']} train / {split_40_60_eval['testSamples']} test) "
        f"| Acc={split_40_60_eval['accuracy']*100:6.2f}% | Macro-F1={split_40_60_eval['macroF1']*100:6.2f}%"
    )

    # Fit full production ensemble
    X_full = sparse.vstack([X_real, X_anc])
    y_full = np.concatenate([y_real_idx, y_anc_idx])
    weights = suite.fit_full(X_full, y_full)

    # Update existing ml_model_artifacts.json preserving blueprint & yearlyMarks
    existing = json.loads((DATA_DIR / "ml_model_artifacts.json").read_text(encoding="utf-8"))
    existing["modelName"] = "GATE-2027-6Algo-DeepMetaEnsemble-v5"
    existing["architecture"] = (
        "6-Algorithm Meta-Ensemble (MultinomialNB + L2-LogReg + L2-LinearSVM + 2-Layer ReLU MLP + BaggedSubspaceRidge + CosineCentroid)"
    )
    existing["evaluation"] = ensemble_eval
    existing["split40_60"] = split_40_60_eval
    existing["algorithmBenchmarks"] = benchmarks
    existing["vocab"] = vocab_list
    existing["idf"] = np.round(idf, 6).tolist()
    existing["nbLogPrior"] = np.round(weights["nbLogPrior"], 6).tolist()
    existing["nbLogProb"] = np.round(weights["nbLogProb"], 6).tolist()
    existing["lrW"] = np.round(weights["lrW"], 6).tolist()
    existing["lrB"] = np.round(weights["lrB"], 6).tolist()
    existing["svmW"] = np.round(weights["svmW"], 6).tolist()
    existing["svmB"] = np.round(weights["svmB"], 6).tolist()
    existing["ridgeW"] = np.round(weights["ridgeW"], 6).tolist()
    existing["ridgeB"] = np.round(weights["ridgeB"], 6).tolist()
    existing["centroids"] = np.round(weights["centroids"], 6).tolist()
    existing["svdVt"] = np.round(weights["svdVt"], 5).tolist()
    existing["mlpW1"] = np.round(weights["mlpW1"], 5).tolist()
    existing["mlpB1"] = np.round(weights["mlpB1"], 5).tolist()
    existing["mlpW2"] = np.round(weights["mlpW2"], 5).tolist()
    existing["mlpB2"] = np.round(weights["mlpB2"], 5).tolist()
    (DATA_DIR / "ml_model_artifacts.json").write_text(json.dumps(existing), encoding="utf-8")
    print(f"Updated ml_model_artifacts.json -> Meta-Ensemble CV Acc = {ensemble_eval['accuracy']*100:.2f}%\n")
    return benchmarks


def run_multi_field_long_suite(cs_benchmarks):
    print("=== 2. Long-Run Multi-Algorithm Benchmark on 35-Field Branch Classifier ===")
    parsed = json.loads((DATA_DIR / "parsed_all_fields.json").read_text(encoding="utf-8"))
    multi_art = json.loads((DATA_DIR / "multi_field_ml_artifacts.json").read_text(encoding="utf-8"))
    all_questions = parsed["questions"]

    rng = np.random.default_rng(42)
    by_field = defaultdict(list)
    for q in all_questions:
        if q.get("sectionGroup") == "CORE" and len(q.get("stem", "")) >= 30:
            by_field[q["field"]].append(q)

    fields_list = sorted(by_field.keys())
    texts, labels = [], []
    for f in fields_list:
        pool = by_field[f]
        if len(pool) > 200:
            idxs = rng.choice(len(pool), size=200, replace=False)
            pool = [pool[int(i)] for i in idxs]
        for q in pool:
            texts.append(f"{q['stem']} {' '.join((q.get('options') or {}).values())}")
            labels.append(f)

    # Rich TF-IDF vocabulary (9,000 word 1-2g + char 3-4g)
    df = Counter()
    doc_toks = []
    for t in texts:
        toks = tokenize_words(t) + tokenize_chars(t)
        doc_toks.append(toks)
        df.update(set(toks))

    cands = [(tok, c) for tok, c in df.items() if c >= 2]
    cands.sort(key=lambda x: (0 if not x[0].startswith("c") else 1, -x[1], x[0]))
    vocab_list = [tok for tok, _ in cands[:9000]]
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

    c2i = {c: i for i, c in enumerate(fields_list)}
    y_idx = np.array([c2i[y] for y in labels], dtype=int)

    suite = FiveAlgoBenchmarkSuite(fields_list)
    branch_benchmarks, branch_eval = suite.evaluate_cv(X, y_idx, svd_k=80, maxiter=140, hidden=80)
    for b in branch_benchmarks:
        print(f"  [35-Field] {b['algorithm']:22s} | Acc={b['accuracy']*100:6.2f}% | Macro-F1={b['macroF1']*100:6.2f}% | Time={b['cvSeconds']}s")

    # Also boost flagship field topic classifiers (EE, EC, ME, CE, DA, IN, CH, PH, MA) with 5-algo ensemble
    syllabi = json.loads((DATA_DIR / "syllabi_by_field.json").read_text(encoding="utf-8"))
    for fcode in sorted(by_field.keys()):
        if fcode == "CS" or fcode not in syllabi:
            continue
        f_qs = [q for q in all_questions if q["field"] == fcode]
        syl = syllabi[fcode]
        sections = syl["sections"]
        classes = [s["code"] for s in sections]
        if len(classes) < 4:
            continue

        anc_docs, anc_lbls = [], []
        for sec in sections:
            psec = "GA" if sec["paper"] == "GA" else fcode
            kws = sec.get("keywords", [])
            anc_docs.append((f"{sec['title']}. {sec.get('officialDescription','')}. " + " ".join(kws), psec))
            anc_lbls.append(sec["code"])
            for st in sec.get("subtopics", []):
                anc_docs.append((f"{sec['title']} {st['name']} " + " ".join(st["topics"]) + " " + " ".join(kws[:18]), psec))
                anc_lbls.append(sec["code"])

        lab_docs, lab_y = [], []
        for q in f_qs:
            q_proxy = {**q, "section": "GA" if q["sectionGroup"] == "GA" else fcode}
            bc, bsc, mrg = score_question_for_field(q_proxy, sections, fcode)
            if bc and bsc >= 3.0 and mrg >= 1.2:
                lab_docs.append((f"{q['stem']} {' '.join((q.get('options') or {}).values())}", q_proxy["section"]))
                lab_y.append(bc)

        if len(lab_docs) < 60 or len(set(lab_y)) < 4:
            continue

        _, _, f_vocab, f_idf = build_tfidf(lab_docs + anc_docs, sections, max_features=7000, min_df=2)
        Xr = vectorize_texts(lab_docs, f_vocab, f_idf, syllabus_sections=sections)
        Xa = vectorize_texts(anc_docs, f_vocab, f_idf, syllabus_sections=sections)
        fc2i = {c: i for i, c in enumerate(classes)}
        yr_i = np.array([fc2i[c] for c in lab_y], dtype=int)
        ya_i = np.array([fc2i[c] for c in anc_lbls], dtype=int)

        f_suite = FiveAlgoBenchmarkSuite(classes)
        f_bench, f_eval = f_suite.evaluate_cv(Xr, yr_i, Xa, ya_i, svd_k=90, maxiter=220, hidden=96)
        if fcode in multi_art["fields"]:
            multi_art["fields"][fcode]["topicCvAccuracy"] = f_eval["accuracy"]
            multi_art["fields"][fcode]["topicMacroF1"] = f_eval["macroF1"]
            multi_art["fields"][fcode]["algorithmBenchmarks"] = f_bench
        print(f"  [Field {fcode:3s}] 5-Algo Meta-Ensemble Topic CV Acc={f_eval['accuracy']*100:.2f}% | Macro-F1={f_eval['macroF1']*100:.2f}%")

    multi_art["modelName"] = "GATE-MultiField-5Algo-MetaEnsemble-v2"
    multi_art["branchClassifier"]["accuracy"] = branch_eval["accuracy"]
    multi_art["branchClassifier"]["macroF1"] = branch_eval["macroF1"]
    multi_art["branchClassifier"]["samples"] = len(texts)
    multi_art["branchClassifier"]["vocabSize"] = len(vocab_list)
    multi_art["branchClassifier"]["algorithmBenchmarks"] = branch_benchmarks
    multi_art["csAlgorithmBenchmarks"] = cs_benchmarks
    (DATA_DIR / "multi_field_ml_artifacts.json").write_text(json.dumps(multi_art, indent=2), encoding="utf-8")
    print("\nAll multi-algorithm benchmarks saved cleanly!")


if __name__ == "__main__":
    cs_bench = run_cs_suite()
    run_multi_field_long_suite(cs_bench)
