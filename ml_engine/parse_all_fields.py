#!/usr/bin/env python3
"""
Parse all extracted GATE papers across all 35 fields in data/extracted_fields/
into data/parsed_all_fields.json (and keep data/parsed_questions.json updated for CS).
"""

import json
import re
from pathlib import Path

from parse_questions import (
    clean_text,
    extract_answer_keys,
    infer_marks_and_section,
    infer_qtype,
    is_junk_question_body,
    is_valid_numeric_stem,
    parse_options,
)

ROOT = Path(__file__).resolve().parent.parent
FIELDS_TXT_DIR = ROOT / "data" / "extracted_fields"
DATA_DIR = ROOT / "data"


def detect_year_and_session(paper_id: str, field: str):
    ym = re.search(r"(20\d{2}|19\d{2})", paper_id)
    year = int(ym.group(1)) if ym else 2020
    sm = re.search(r"[_-](\d+|[A-Z]{2}\d*)$", paper_id, re.I)
    session = sm.group(1).upper() if sm else field
    return year, session


def parse_field_paper(txt_path: Path, field: str):
    paper_id = txt_path.stem
    year, session = detect_year_and_session(paper_id, field)
    raw = txt_path.read_text(encoding="utf-8", errors="ignore")
    if len(raw.strip()) < 200:
        return []

    answer_keys = extract_answer_keys(raw)
    cleaned = clean_text(raw)

    q_marker = re.compile(
        r"(?m)^\s*(?:Question\s+Number\s*:\s*(\d{1,2})|[a-zA-Z]{0,3}No\.?\s*(\d{1,2})\b\.?|Q\.?\s*(\d{1,2})\b\.?)\s*(.*)$"
    )
    matches = list(q_marker.finditer(cleaned))

    questions = []
    seen_stems = set()
    seen_ids = set()
    section_hint = "GA" if year >= 2021 or year in (2015, 2020) else "CORE"

    for idx, m in enumerate(matches):
        q_num = int(m.group(1) or m.group(2) or m.group(3))
        if q_num < 1 or q_num > 85:
            continue

        prefix_start = matches[idx - 1].end() if idx > 0 else 0
        prefix = cleaned[prefix_start : m.start()]
        if re.search(r"General Aptitude", prefix, re.I):
            section_hint = "GA"
        elif re.search(r"(Technical|Carry ONE mark|Q\.11\s*[–-]\s*Q\.35|Question Paper Name)", prefix, re.I):
            if not re.search(r"General Aptitude", prefix[-200:], re.I):
                section_hint = "CORE"

        end_pos = matches[idx + 1].start() if idx + 1 < len(matches) else len(cleaned)
        body = cleaned[m.start() : end_pos]
        body = re.split(r"=== EMBEDDED PDF TEXT|END OF THE QUESTION PAPER", body)[0]

        header_marks = None
        header_qtype = None
        line1 = body.splitlines()[0] if body else ""
        cm = re.search(r"Correct\s*:\s*([12])\b", line1, re.I)
        if cm:
            header_marks = int(cm.group(1))
        tm = re.search(r"Question\s+Type\s*:\s*(MCQ|MSQ|NAT)", line1, re.I)
        if tm:
            header_qtype = tm.group(1).upper()

        if m.group(1):
            lines = body.splitlines()
            body = "\n".join(lines[1:]).strip()
        else:
            body = re.sub(r"^\s*(?:[a-zA-Z]{0,3}No\.?\s*\d{1,2}\.?|Q\.?\s*\d{1,2}\.?)\s*", "", body, count=1).strip()

        if is_junk_question_body(body):
            continue

        stem, opts = parse_options(body)
        if len(stem) < 20 or len(re.findall(r"[A-Za-z]{2,}", stem)) < 4:
            continue

        stem_sig = re.sub(r"\W+", "", stem.lower())[:90]
        if stem_sig in seen_stems:
            continue
        seen_stems.add(stem_sig)

        sec_raw, marks = infer_marks_and_section(year, q_num, "GA" if section_hint == "GA" else "CS", header_marks)
        section = "GA" if sec_raw == "GA" else "CORE"
        qtype = header_qtype or infer_qtype(stem, opts)

        unique_key = f"{field}_{paper_id}_{section}_{q_num}"
        if unique_key in seen_ids:
            unique_key = f"{field}_{paper_id}_{section}_{q_num}_{idx}"
        seen_ids.add(unique_key)

        key_info = answer_keys.get(f"{sec_raw}-{q_num}") or answer_keys.get(q_num)
        answer = key_info["answer"] if key_info else None
        if key_info and key_info.get("qType"):
            qtype = key_info["qType"]

        # Eliminate blank MCQs / MSQs with missing option choices
        if qtype in ("MCQ", "MSQ") and len(opts) < 2:
            if is_valid_numeric_stem(stem):
                qtype = "NAT"
            else:
                continue

        neg = round(marks / 3.0, 2) if qtype == "MCQ" else 0.0

        questions.append({
            "id": unique_key,
            "field": field,
            "paperId": paper_id,
            "year": year,
            "session": session,
            "section": "GA" if section == "GA" else "CS" if field == "CS" else field,
            "sectionGroup": "GA" if section == "GA" else "CORE",
            "qNum": q_num,
            "qType": qtype,
            "marks": marks,
            "negativeMarks": neg,
            "stem": re.sub(r"\n{3,}", "\n\n", stem).strip(),
            "options": opts,
            "answer": answer,
        })

    return questions


def main():
    field_dirs = sorted(d for d in FIELDS_TXT_DIR.iterdir() if d.is_dir())
    all_questions = []
    field_summary = []

    for fdir in field_dirs:
        field = fdir.name
        txt_files = sorted(p for p in fdir.glob("*.txt") if not p.name.startswith("_"))
        f_qs = []
        for txt in txt_files:
            f_qs.extend(parse_field_paper(txt, field))
        all_questions.extend(f_qs)
        field_summary.append({
            "field": field,
            "papers": len(txt_files),
            "questions": len(f_qs),
        })
        print(f"  [{field:5s}] {len(txt_files):2d} papers -> {len(f_qs):4d} parsed Qs")

    out_path = DATA_DIR / "parsed_all_fields.json"
    out_path.write_text(
        json.dumps(
            {
                "totalFields": len(field_dirs),
                "totalQuestions": len(all_questions),
                "fieldSummary": field_summary,
                "questions": all_questions,
            },
            ensure_ascii=False,
        ),
        encoding="utf-8",
    )
    print(f"Total parsed across {len(field_dirs)} fields: {len(all_questions)} questions -> {out_path}")


if __name__ == "__main__":
    main()
