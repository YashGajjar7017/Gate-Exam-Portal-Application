#!/usr/bin/env python3
"""
Parse all extracted GATE CS .txt papers in data/extracted_papers/
into structured questions (data/parsed_questions.json).

Handles:
- Modern GATE format (2021-2026): GA Q.1-Q.10, CS Q.11-Q.65
- Classic GATE format (2010-2020): CS Q.1-Q.55 + GA Q.1-Q.10 (or Q.56-Q.65)
- TCS Export format (2015, 2017): "Question Number : <n>"
- Pre-GA format (2007-2009): CS Q.1-Q.85 / Q.1-Q.65
- OCR outputs & hybrid answer-key papers (2015, 2017, 2020)
"""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TXT_DIR = ROOT / "data" / "extracted_papers"
DATA_DIR = ROOT / "data"
DATA_DIR.mkdir(parents=True, exist_ok=True)


def clean_text(text: str) -> str:
    lines = []
    for raw_line in text.replace("\f", "\n").splitlines():
        s = raw_line.strip()
        if re.match(r"^Page\s+\d+\s+of\s+\d+$", s, re.I):
            continue
        if re.match(r"^Organis?ing Institute\s*:", s, re.I):
            continue
        if re.match(r"^Computer Science\s*(&|and)\s*Information Technology(\s*\(CS\d*\))?$", s, re.I):
            continue
        if re.match(r"^CS\s*-\s*[A-Z]\s*\d+/\d+$", s):
            continue
        if re.match(r"^---\s*PAGE\s+\d+\s*---$", s):
            continue
        lines.append(raw_line.rstrip())
    return "\n".join(lines)


def detect_year_and_session(paper_id: str):
    m = re.match(r"^(\d{4})_(CS\d*)$", paper_id, re.I)
    if m:
        return int(m.group(1)), m.group(2).upper()
    return 2020, "CS"


def extract_answer_keys(raw_text: str):
    keys = {}
    for m in re.finditer(
        r"Question Number\s*:\s*(\d+)\s+Question Type\s*:\s*(MCQ|MSQ|NAT).*?Correct Answer\s*:\s*([^\n\r]+)",
        raw_text,
        re.S | re.I,
    ):
        qnum = int(m.group(1))
        qtype = m.group(2).upper()
        ans = m.group(3).strip()
        keys[qnum] = {"qType": qtype, "answer": ans}

    for m in re.finditer(
        r"\b(\d{1,2})\s+(MCQ|MSQ|NAT)\s+(GA|CS)\s+([A-D]|-?\d+(?:\.\d+)?\s+to\s+-?\d+(?:\.\d+)?|[A-D](?:;[A-D])+)\s+([12])\b",
        raw_text,
        re.I,
    ):
        qnum = int(m.group(1))
        sec = m.group(3).upper()
        keys[f"{sec}-{qnum}"] = {
            "qType": m.group(2).upper(),
            "section": sec,
            "answer": m.group(4).strip(),
            "marks": int(m.group(5)),
        }
    return keys


def parse_options(block: str):
    # Strip trailing 2015 "Options :\n 1. ..." markers from OCR
    clean_block = re.split(r"\n\s*Options\s*:\s*\n", block, maxsplit=1)[0]

    opt_pattern = re.compile(
        r"(?:^|\n|\s)\(A\)\s*(.*?)\s+(?:\(B\))\s*(.*?)\s+(?:\(C\))\s*(.*?)\s+(?:\(D\))\s*(.*)$",
        re.S,
    )
    m = opt_pattern.search(clean_block)
    if not m:
        lines = clean_block.splitlines()
        opt_indices = {}
        for idx, ln in enumerate(lines):
            om = re.match(r"^\s*\(([A-D])\)\s*(.*)$", ln)
            if om:
                opt_indices[om.group(1)] = (idx, om.group(2))
        if len(opt_indices) >= 3 and "A" in opt_indices and "B" in opt_indices:
            first_idx = opt_indices["A"][0]
            stem = "\n".join(lines[:first_idx]).strip()
            opts = {}
            order = sorted(opt_indices.items(), key=lambda x: x[1][0])
            for i, (label, (start_i, first_txt)) in enumerate(order):
                end_i = order[i + 1][1][0] if i + 1 < len(order) else len(lines)
                rest = [first_txt] + [lines[k].strip() for k in range(start_i + 1, end_i)]
                opts[label] = re.sub(r"\s+", " ", " ".join(rest)).strip()
            return stem, opts
        return clean_block.strip(), {}

    stem = clean_block[: m.start()].strip()
    opts = {
        "A": re.sub(r"\s+", " ", m.group(1)).strip(),
        "B": re.sub(r"\s+", " ", m.group(2)).strip(),
        "C": re.sub(r"\s+", " ", m.group(3)).strip(),
        "D": re.sub(r"\s+", " ", m.group(4)).strip(),
    }
    return stem, opts


def infer_qtype(stem: str, opts: dict) -> str:
    low = stem.lower()
    if not opts or len(opts) < 2:
        return "NAT"
    if any(
        phrase in low
        for phrase in [
            "which of the following statement(s)",
            "which of the following is/are",
            "are true",
            "are correct",
            "select all",
            "multiple select",
            "more than one option",
        ]
    ):
        return "MSQ"
    return "MCQ"


def infer_marks_and_section(year: int, q_num: int, section_hint: str, header_marks: int = None):
    if year >= 2021:
        if q_num <= 10:
            return "GA", (1 if q_num <= 5 else 2)
        return "CS", (1 if q_num <= 35 else 2)

    if section_hint == "GA":
        if q_num <= 10:
            return "GA", (header_marks or (1 if q_num <= 5 else 2))
        return "GA", (header_marks or (1 if q_num <= 60 else 2))

    if q_num <= 25:
        return "CS", (header_marks or 1)
    if q_num <= 55:
        return "CS", (header_marks or 2)
    if q_num <= 60:
        return "GA", (header_marks or 1)
    return "GA", (header_marks or 2)


def parse_paper(txt_path: Path):
    paper_id = txt_path.stem
    year, session = detect_year_and_session(paper_id)
    raw = txt_path.read_text(encoding="utf-8", errors="ignore")
    answer_keys = extract_answer_keys(raw)
    cleaned = clean_text(raw)

    # Match "Q.1" / "Q 1", "Question Number : 1", and GATE 2020 OCR "QNo.1" / "No.2"
    q_marker = re.compile(
        r"(?m)^\s*(?:Question\s+Number\s*:\s*(\d{1,2})|[a-zA-Z]{0,3}No\.?\s*(\d{1,2})\b\.?|Q\.?\s*(\d{1,2})\b\.?)\s*(.*)$"
    )
    matches = list(q_marker.finditer(cleaned))

    questions = []
    seen_stems = set()
    seen_ids = set()
    section_hint = "GA" if year >= 2021 or year in (2015, 2020) else "CS"

    for idx, m in enumerate(matches):
        q_num = int(m.group(1) or m.group(2) or m.group(3))
        if q_num < 1 or q_num > 85:
            continue

        prefix_start = matches[idx - 1].end() if idx > 0 else 0
        prefix = cleaned[prefix_start : m.start()]
        if re.search(r"General Aptitude", prefix, re.I):
            section_hint = "GA"
        elif re.search(r"(Technical|Computer Science|CS\s*:|Q\.11\s*[–-]\s*Q\.35|Question Paper Name)", prefix, re.I):
            if not re.search(r"General Aptitude", prefix[-200:], re.I):
                section_hint = "CS"

        end_pos = matches[idx + 1].start() if idx + 1 < len(matches) else len(cleaned)
        body = cleaned[m.start() : end_pos]
        body = re.split(r"=== EMBEDDED PDF TEXT|END OF THE QUESTION PAPER", body)[0]

        # Extract inline metadata from "Question Number : X Question Type : MCQ / Correct : 2 Wrong : -0.66"
        header_marks = None
        header_qtype = None
        line1 = body.splitlines()[0] if body else ""
        cm = re.search(r"Correct\s*:\s*([12])\b", line1, re.I)
        if cm:
            header_marks = int(cm.group(1))
        tm = re.search(r"Question\s+Type\s*:\s*(MCQ|MSQ|NAT)", line1, re.I)
        if tm:
            header_qtype = tm.group(1).upper()

        # Strip the marker line / prefix
        if m.group(1):  # "Question Number : ..."
            lines = body.splitlines()
            body = "\n".join(lines[1:]).strip()
        else:
            body = re.sub(r"^\s*(?:[a-zA-Z]{0,3}No\.?\s*\d{1,2}\.?|Q\.?\s*\d{1,2}\.?)\s*", "", body, count=1).strip()

        if re.match(r"^[–\-]\s*Q\.?\d+", body) or len(body) < 25:
            continue
        if body.lower().startswith("carry one mark") or body.lower().startswith("carry two mark"):
            continue
        # Skip answer/solution explanation blocks in multi-set compilations (e.g. 2013/2014)
        if re.match(r"^(Ans\.|Answer\s*:|\([A-D]\)\s*$)", body.strip(), re.I):
            continue

        stem, opts = parse_options(body)
        if len(stem) < 15:
            continue

        # Deduplicate repeated questions across sets in 2013/2014 compilations
        stem_sig = re.sub(r"\W+", "", stem.lower())[:90]
        if stem_sig in seen_stems:
            continue
        seen_stems.add(stem_sig)

        section, marks = infer_marks_and_section(year, q_num, section_hint, header_marks)
        qtype = header_qtype or infer_qtype(stem, opts)
        neg = round(marks / 3.0, 2) if qtype == "MCQ" else 0.0

        unique_key = f"{paper_id}_{section}_{q_num}"
        if unique_key in seen_ids:
            unique_key = f"{paper_id}_{section}_{q_num}_{idx}"
        seen_ids.add(unique_key)

        key_info = answer_keys.get(f"{section}-{q_num}") or answer_keys.get(q_num)
        answer = key_info["answer"] if key_info else None
        if key_info and key_info.get("qType"):
            qtype = key_info["qType"]
            neg = round(marks / 3.0, 2) if qtype == "MCQ" else 0.0

        questions.append({
            "id": unique_key,
            "paperId": paper_id,
            "year": year,
            "session": session,
            "section": section,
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
    txt_files = sorted(p for p in TXT_DIR.glob("*.txt") if not p.name.startswith("_"))
    all_questions = []
    paper_stats = []

    for txt in txt_files:
        qs = parse_paper(txt)
        all_questions.extend(qs)
        paper_stats.append({
            "paperId": txt.stem,
            "questionCount": len(qs),
            "gaCount": sum(1 for q in qs if q["section"] == "GA"),
            "csCount": sum(1 for q in qs if q["section"] == "CS"),
            "mcqCount": sum(1 for q in qs if q["qType"] == "MCQ"),
            "msqCount": sum(1 for q in qs if q["qType"] == "MSQ"),
            "natCount": sum(1 for q in qs if q["qType"] == "NAT"),
        })

    out_path = DATA_DIR / "parsed_questions.json"
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(
            {
                "totalPapers": len(txt_files),
                "totalQuestions": len(all_questions),
                "paperStats": paper_stats,
                "questions": all_questions,
            },
            f,
            indent=2,
            ensure_ascii=False,
        )

    print(f"Parsed {len(all_questions)} questions across {len(txt_files)} papers -> {out_path}")
    for st in paper_stats:
        print(f"  {st['paperId']:10s}: {st['questionCount']:3d} Qs (GA={st['gaCount']}, CS={st['csCount']}, MCQ={st['mcqCount']}, MSQ={st['msqCount']}, NAT={st['natCount']})")


if __name__ == "__main__":
    main()
