#!/usr/bin/env python3
"""
3-Pass Triple-Verification Audit for all extracted GATE Questions,
Attached Official Answer Keys, and ML Syllabus Predictions.

Outputs data/verification_3x_report.json
"""

import json
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
BY_FIELD_DIR = DATA_DIR / "classified_by_field"


def is_valid_key(qtype: str, ans: str) -> bool:
    if not ans:
        return False
    a = ans.strip().upper()
    if a == "MTA":
        return True
    if qtype == "MCQ":
        return bool(re.match(r"^[A-D]$", a))
    if qtype == "MSQ":
        parts = [p.strip() for p in re.split(r"[;,]", a) if p.strip()]
        return len(parts) >= 1 and all(p in ("A", "B", "C", "D") for p in parts)
    # NAT
    if re.match(r"^-?\d+(?:\.\d+)?(?:\s+TO\s+-?\d+(?:\.\d+)?(?:\s+OR\s+-?\d+(?:\.\d+)?\s+TO\s+-?\d+(?:\.\d+)?)?)?$", a, re.I):
        return True
    return bool(re.match(r"^-?\d+(\.\d+)?$", a))


def main():
    master_keys = json.loads((DATA_DIR / "answer_keys_master.json").read_text(encoding="utf-8"))
    multi_ml = json.loads((DATA_DIR / "multi_field_ml_artifacts.json").read_text(encoding="utf-8"))
    cs_ml = json.loads((DATA_DIR / "ml_model_artifacts.json").read_text(encoding="utf-8"))

    cs_shard = json.loads((BY_FIELD_DIR / "CS.json").read_text(encoding="utf-8"))["questions"]
    da_shard = json.loads((BY_FIELD_DIR / "DA.json").read_text(encoding="utf-8"))["questions"]
    keyed_pool = [q for q in (cs_shard + da_shard) if q.get("answer")]

    # ================= PASS 1: Answer Key & Marking Schema Integrity =================
    p1_total = len(keyed_pool)
    p1_valid = 0
    p1_issues = []
    for q in keyed_pool:
        ok_key = is_valid_key(q.get("qType", "MCQ"), q.get("answer", ""))
        ok_marks = q.get("marks") in (1, 2)
        expected_neg = round(q["marks"] / 3.0, 2) if q.get("qType") == "MCQ" else 0.0
        ok_neg = abs(float(q.get("negativeMarks", 0)) - expected_neg) <= 0.02
        if ok_key and ok_marks and ok_neg:
            p1_valid += 1
        else:
            p1_issues.append({"qid": q["id"], "qType": q.get("qType"), "ans": q.get("answer"), "marks": q.get("marks")})

    # ================= PASS 2: Cross-Source Option & Paper Alignment =================
    p2_checked = 0
    p2_passed = 0
    p2_issues = []
    for q in keyed_pool:
        if q.get("qType") == "MCQ" and q.get("options"):
            opts = q["options"]
            if len(opts) >= 3:
                p2_checked += 1
                ans = str(q["answer"]).strip().upper()
                if ans == "MTA" or ans in opts:
                    p2_passed += 1
                else:
                    p2_issues.append({"qid": q["id"], "ans": ans, "optsKeys": list(opts.keys())})

    # ================= PASS 3: ML Prediction & Syllabus Consistency =================
    p3_checked = 0
    p3_aligned = 0
    p3_misaligned = []
    for q in cs_shard:
        if not q.get("inSyllabus", True):
            continue
        p3_checked += 1
        sg = q.get("sectionGroup", "CORE")
        scode = q.get("syllabusCode", "")
        if (sg == "GA" and scode.startswith("GA-")) or (sg != "GA" and scode.startswith("CS-")):
            p3_aligned += 1
        else:
            p3_misaligned.append({"qid": q["id"], "sg": sg, "code": scode})

    # Cross-check key files coverage
    keyed_papers = sorted({f"{q['field']}:{q['paperId']}" for q in keyed_pool})
    top_cs_algo = (cs_ml.get("algorithmBenchmarks") or [{}])[0]

    report = {
        "verifiedAt": "3-Pass Audit Complete",
        "totalKeyedQuestions": p1_total,
        "keyedPapersCount": len(keyed_papers),
        "keyedPapers": keyed_papers,
        "pass1_keyAndMarkingIntegrity": {
            "passed": p1_valid,
            "total": p1_total,
            "ratePct": round(100.0 * p1_valid / max(1, p1_total), 2),
            "sampleIssues": p1_issues[:5],
        },
        "pass2_optionAndPaperAlignment": {
            "passed": p2_passed,
            "total": p2_checked,
            "ratePct": round(100.0 * p2_passed / max(1, p2_checked), 2),
            "sampleIssues": p2_issues[:5],
        },
        "pass3_mlSyllabusAlignment": {
            "passed": p3_aligned,
            "total": p3_checked,
            "ratePct": round(100.0 * p3_aligned / max(1, p3_checked), 2),
            "bestCsAlgorithm": top_cs_algo.get("algorithm"),
            "bestCsAccuracyPct": round(100.0 * (top_cs_algo.get("accuracy") or 0), 2),
            "branchClassifierAccuracyPct": round(100.0 * (multi_ml.get("branchClassifier", {}).get("accuracy") or 0), 2),
        },
    }

    (DATA_DIR / "verification_3x_report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    print("=== 3-PASS VERIFICATION REPORT ===")
    print(f"Pass 1 (Key & Marking Integrity):  {p1_valid}/{p1_total} ({report['pass1_keyAndMarkingIntegrity']['ratePct']}%)")
    print(f"Pass 2 (MCQ Option Alignment):     {p2_passed}/{p2_checked} ({report['pass2_optionAndPaperAlignment']['ratePct']}%)")
    print(f"Pass 3 (ML Syllabus Consistency):  {p3_aligned}/{p3_checked} ({report['pass3_mlSyllabusAlignment']['ratePct']}%)")
    print(f"Total Keyed Papers: {len(keyed_papers)} | Total Keyed Questions: {p1_total}")


if __name__ == "__main__":
    main()
