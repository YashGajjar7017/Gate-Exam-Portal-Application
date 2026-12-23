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
        s = re.sub(r"[^\x20-\x7E\t°±×÷≤≥≠≈∈∉∪∩⊂⊆∀∃→⇒↔αβγδεθλμπσφωΩ∑∏∫√∞]", " ", raw_line).strip()
        if not s:
            lines.append("")
            continue
        # Fix common OCR typos & misprinted option markers
        s = re.sub(r"\bQNo\.?\s*t\b", "QNo.1", s, flags=re.I)
        s = re.sub(r"\b(?:aMNo|qNo|QNo|@\.No|a\.No)\s*\.?\s*(\d+)", r"QNo.\1", s, flags=re.I)
        s = re.sub(r"(?:^|\s)\(4\)\s+", " (A) ", s)
        s = re.sub(r"(?:^|\s)\(8\)\s+", " (B) ", s)
        s = re.sub(r"(?:^|\s)\(0\)\s+", " (D) ", s)
        s = re.sub(r"\b(?:kio|ki)/h\b", "km/h", s, flags=re.I)
        s = re.sub(r"\barc of\b", "are of", s)
        s = re.sub(r"\bwilh\b", "with", s)
        s = re.sub(r"\beuch\b", "each", s)
        s = re.sub(r"\bcary\b", "carry", s)
        s = re.sub(r"\bfollowing\s+slatements\b", "following statements", s, flags=re.I)
        s = re.sub(r"\bcomplcxity\b", "complexity", s, flags=re.I)
        s = re.sub(r"\balgorilhm\b", "algorithm", s, flags=re.I)
        # Drop pure OCR noise lines
        alnum = sum(1 for c in s if c.isalnum())
        if len(s) > 4 and (alnum / len(s)) < 0.35 and not any(c in s for c in "0123456789=+-*/<>()"):
            continue
        if re.match(r"^Page\s+\d+\s+of\s+\d+$", s, re.I):
            continue
        if re.match(r"^Organis?ing Institute\s*:", s, re.I):
            continue
        if re.match(r"^Computer Science\s*(&|and)\s*Information Technology(\s*\(CS\d*\))?$", s, re.I):
            continue
        if re.match(r"^(?:CS|AG|EC|EE|ME|CE|IN|CH|PH|MA|AE|AR|BT|CY|DA|EY|GE|GG|MN|MT|NM|PE|PI|ST|TF|XE|XH|XL)\s*[-–]?\s*[A-Z]?\s*\d+/\d+\b", s):
            continue
        if re.match(r"^GATE\s+(?:19|20)\d{2}\b", s, re.I) and len(s) < 65:
            continue
        if re.match(r"^---\s*PAGE\s+\d+\s*---$", s):
            continue
        # Strip inline footer strings like "AG 2/12 2012 AGRICULTURAL ENGG. – AG"
        cleaned_line = re.sub(
            r"\b[A-Z]{2,4}\s+\d{1,2}/\d{1,2}\s+(?:19|20)\d{2}\s+[A-Z0-9&\.\-\s]{3,40}[–\-]\s*[A-Z]{2,4}\b.*$",
            "",
            raw_line,
        ).rstrip()
        if cleaned_line.strip():
            lines.append(cleaned_line)
    return "\n".join(lines)


def detect_year_and_session(paper_id: str):
    m = re.match(r"^(\d{4})_(CS\d*)$", paper_id, re.I)
    if m:
        return int(m.group(1)), m.group(2).upper()
    return 2020, "CS"


def extract_answer_keys(raw_text: str):
    keys = {}
    for m in re.finditer(
        r"Question Number\s*:\s*(\d+)\s+Question Type\s*:\s*(NAT)\s+(?:(?!Question Number).){0,120}?Correct Answer\s*:\s*([-\d\.]+(?:\s+to\s+[-\d\.]+)?)",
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


def _clean_option_val(val: str) -> str:
    # Strip trailing common-data / linked-answer / page-footer noise
    val = re.split(
        r"\b(?:Common Data(?: Questions)?|Statement for Linked Answer|Linked Answer Questions|END OF THE QUESTION PAPER)\b",
        val,
        maxsplit=1,
        flags=re.I,
    )[0]
    val = re.sub(
        r"\b[A-Z]{2,4}\s+\d{1,2}/\d{1,2}\s+(?:19|20)\d{2}\s+[A-Z0-9&\.\-\s]{3,40}[–\-]\s*[A-Z]{2,4}\b.*$",
        "",
        val,
    )
    return re.sub(r"\s+", " ", val).strip()


def _scan_option_markers(clean_block: str, pattern: str):
    markers = list(re.finditer(pattern, clean_block))
    pos_map = {}
    for m in markers:
        lbl = m.group(1).upper()
        if lbl not in pos_map:
            pos_map[lbl] = (m.start(), m.end())
    if "A" in pos_map and "B" in pos_map and pos_map["A"][0] < pos_map["B"][0]:
        order = sorted(pos_map.items(), key=lambda x: x[1][0])
        stem = clean_block[: order[0][1][0]].strip()
        opts = {}
        for i, (lbl, (_, val_start)) in enumerate(order):
            val_end = order[i + 1][1][0] if i + 1 < len(order) else len(clean_block)
            cleaned_v = _clean_option_val(clean_block[val_start:val_end])
            if cleaned_v:
                opts[lbl] = cleaned_v
        if len(opts) >= 2:
            return stem, opts
    return None


def parse_options(block: str):
    # Support TCS 2015 "Options :\n 1. ... 2. ... 3. ... 4. ..." if no (A)-(D) exists
    tcs_split = re.split(r"\n\s*Options\s*:\s*\n", block, maxsplit=1)
    clean_block = tcs_split[0]
    if len(clean_block) > 4000:
        clean_block = clean_block[:4000]

    for pat in (
        r"(?:^|\s)\(([A-D])\)\s*",
        r"(?:^|\s)\(([a-d])\)\s*",
        r"(?:^|\n)\s*([A-D])\)\s+",
        r"(?:^|\n)\s*([A-D])\.\s+",
    ):
        found = _scan_option_markers(clean_block, pat)
        if found:
            return found

    if len(tcs_split) == 2:
        opt_sec = tcs_split[1][:1800]
        num_markers = list(re.finditer(r"(?:^|\n)\s*([1-4])[\.\)]\s+", opt_sec))
        lbl_map = {"1": "A", "2": "B", "3": "C", "4": "D"}
        pos_map = {}
        for m in num_markers:
            lbl = lbl_map.get(m.group(1))
            if lbl and lbl not in pos_map:
                pos_map[lbl] = (m.start(), m.end())
        if "A" in pos_map and "B" in pos_map:
            order = sorted(pos_map.items(), key=lambda x: x[1][0])
            opts = {}
            for i, (lbl, (_, val_start)) in enumerate(order):
                val_end = order[i + 1][1][0] if i + 1 < len(order) else len(opt_sec)
                cleaned_v = _clean_option_val(opt_sec[val_start:val_end])
                if cleaned_v:
                    opts[lbl] = cleaned_v
            if len(opts) >= 2:
                return clean_block.strip(), opts

    return clean_block.strip(), {}


def is_junk_question_body(body: str) -> bool:
    s = body.strip()
    if len(s) < 25:
        return True
    low = s.lower()
    if re.match(r"^[–\-−]*\s*(?:to\s*)?Q\.?\s*\d+", s, re.I):
        return True
    if low.startswith("carry one mark") or low.startswith("carry two mark"):
        return True
    if "carry one mark each" in low[:80] or "carry two marks each" in low[:80]:
        return True
    if re.match(r"^(Ans\.|Answer\s*:|Key\s*:|Solution\s*:|\([A-D]\)\s*$)", s, re.I):
        return True
    if len(re.findall(r"[A-Za-z]{2,}", s)) < 4:
        return True
    return False


def is_valid_numeric_stem(stem: str) -> bool:
    low = stem.lower()
    return any(
        k in low
        for k in (
            "___",
            "?",
            "value of",
            "equal to",
            "rounded to",
            "decimal place",
            "nearest integer",
            "how many",
            "percentage",
            " is ",
            "will be",
            "determine",
            "calculate",
            "find ",
        )
    )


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

    # In ALL GATE exams 2010-2020, Q.11-Q.55 are ALWAYS Core Technical (never General Aptitude)
    if 11 <= q_num <= 55:
        return "CS", (header_marks or (1 if q_num <= 25 else 2))

    if section_hint == "GA":
        if q_num <= 10:
            return "GA", (header_marks or (1 if q_num <= 5 else 2))
        if q_num >= 56:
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

    # Match "Q.1" / "Q 1", "Question Number : 1", and GATE 2020 OCR "QNo.1" / "Q.No. 5" / "a.No.4" / "@.No.6"
    q_marker = re.compile(
        r"(?m)^\s*(?:Question\s+Number\s*:\s*(\d{1,2})|[a-zA-Z@]{0,3}\.?No\.?\s*(\d{1,2})\b\.?|Q\.?\s*(\d{1,2})\b\.?)\s*(.*)$"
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

        if is_junk_question_body(body):
            continue

        stem, opts = parse_options(body)
        if len(stem) < 20 or len(re.findall(r"[A-Za-z]{2,}", stem)) < 4:
            continue

        # Deduplicate repeated questions across sets in 2013/2014 compilations
        stem_sig = re.sub(r"\W+", "", stem.lower())[:90]
        if stem_sig in seen_stems:
            continue
        seen_stems.add(stem_sig)

        section, marks = infer_marks_and_section(year, q_num, section_hint, header_marks)
        qtype = header_qtype or infer_qtype(stem, opts)

        unique_key = f"{paper_id}_{section}_{q_num}"
        if unique_key in seen_ids:
            unique_key = f"{paper_id}_{section}_{q_num}_{idx}"
        seen_ids.add(unique_key)

        key_info = answer_keys.get(f"{section}-{q_num}") or answer_keys.get(q_num)
        answer = key_info["answer"] if key_info else None
        if key_info and key_info.get("qType"):
            qtype = key_info["qType"]

        # Never emit blank MCQs/MSQs (if options failed to parse as text, only allow NAT when valid numeric stem)
        if qtype in ("MCQ", "MSQ") and len(opts) < 2:
            if is_valid_numeric_stem(stem):
                qtype = "NAT"
            else:
                continue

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
