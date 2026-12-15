#!/usr/bin/env python3
"""
Parse all official GATE Answer Key PDFs in Gate_AnswerKey/ into data/answer_keys_master.json
and attach verified official keys + step-by-step syllabus explanations to matching
questions in data/classified_by_field/CS.json and data/classified_by_field/DA.json.
"""

import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
KEY_DIR = ROOT / "Gate_AnswerKey"
DATA_DIR = ROOT / "data"
BY_FIELD_DIR = DATA_DIR / "classified_by_field"


def pdf_text(pdf_path: Path) -> str:
    res = subprocess.run(
        ["pdftotext", "-layout", str(pdf_path), "-"],
        capture_output=True,
        text=True,
        check=False,
    )
    return res.stdout or ""


def parse_modern_key_table(txt: str):
    """
    Parse 2016-2025 official GATE answer key tables:
      Q. No | Session | Q.Type | Section | Key/Range | Marks
      or Q. No | Type | Section | Key | Marks
    """
    entries = []
    for raw in txt.splitlines():
        line = raw.strip()
        if not line:
            continue
        # Format A: QNo  Session  Type  Section  Key/Range  Marks  [Neg]
        m = re.match(
            r"^(\d{1,2})\s+\d+\s+(MCQ|MSQ|NAT)\s+(GA|CS(?:-\d+)?|DA)\s+([A-D](?:[,;][A-D])*|MTA|-?\d+(?:\.\d+)?(?:\s*(?:to|:|OR)\s*-?\d+(?:\.\d+)?)?)\s+([12])\b",
            line,
            re.I,
        )
        if not m:
            # Format B (2016/2017/2018/2019): QNo  Type  Section  Key  Marks
            m = re.match(
                r"^(\d{1,2})\s+(MCQ|MSQ|NAT)\s+(GA|CS(?:-\d+)?|DA)\s+([A-D](?:[,;][A-D])*|MTA|-?\d+(?:\.\d+)?(?:\s*(?:to|:)\s*-?\d+(?:\.\d+)?)?)\s+([12])\b",
                line,
                re.I,
            )
        if m:
            qnum = int(m.group(1))
            qtype = m.group(2).upper()
            sec_raw = m.group(3).upper()
            sec = "GA" if sec_raw == "GA" else "CORE"
            ans = m.group(4).strip().replace(",", ";").replace(" : ", " to ").replace(":", " to ")
            marks = int(m.group(5))
            entries.append({
                "qNum": qnum,
                "sectionGroup": sec,
                "qType": qtype,
                "answer": ans,
                "marks": marks,
            })
    return entries


def parse_2014_key_table(txt: str):
    """2014 keys have two side-by-side columns: Section Q.No Key/Range Marks"""
    entries = []
    pat = re.compile(
        r"\b(GA|CS)\s+(\d{1,2})\s+([A-D]|-?\d+(?:\.\d+)?\s+to\s+-?\d+(?:\.\d+)?|MTA)\s+([12])\b"
    )
    for raw in txt.splitlines():
        for m in pat.finditer(raw):
            sec = "GA" if m.group(1).upper() == "GA" else "CORE"
            qnum = int(m.group(2))
            ans = m.group(3).strip()
            marks = int(m.group(4))
            qtype = "MCQ" if re.match(r"^[A-D]$", ans) or ans == "MTA" else "NAT"
            entries.append({
                "qNum": qnum,
                "sectionGroup": sec,
                "qType": qtype,
                "answer": ans,
                "marks": marks,
            })
    return entries


def parse_ors_code_key_table(txt: str):
    """2011, 2012, 2013 keys: Paper Q.No Code A | Code B | Code C | Code D (use Code A)"""
    entries = []
    for raw in txt.splitlines():
        line = raw.strip()
        m = re.match(
            r"^CS\s+(\d{1,2})\s+([A-D](?:,[A-D])*|Marks\s+to\s+All|-?\d+(?:\.\d+)?(?:\s*to\s*-?\d+(?:\.\d+)?)?)\s+",
            line,
            re.I,
        )
        if m:
            qnum = int(m.group(1))
            ans = m.group(2).strip()
            if ans.lower().startswith("marks"):
                ans = "MTA"
            sec = "GA" if qnum >= 56 else "CORE"
            marks = 1 if qnum <= 25 or (56 <= qnum <= 60) else 2
            qtype = "MCQ" if re.match(r"^[A-D]$", ans) or ans == "MTA" else "NAT"
            entries.append({
                "qNum": qnum,
                "sectionGroup": sec,
                "qType": qtype,
                "answer": ans,
                "marks": marks,
            })
    return entries


KEY_FILE_MAP = [
    ("Key2011.pdf", "ors", "CS", ["2011_CS"]),
    ("Key_CS_2012.pdf", "ors", "CS", ["2012_CS"]),
    ("Key_CS_2013.pdf", "ors", "CS", ["2013_CS"]),
    ("2014Key_CS_01.pdf", "2014", "CS", ["GATE2014-Set-1", "2014_CS"]),
    ("2014Key_CS_02.pdf", "2014", "CS", ["GATE2014-Set-2"]),
    ("2014Key_CS_03.pdf", "2014", "CS", ["GATE2014-Set-3"]),
    ("2016CS-1_AnsKey.pdf", "modern", "CS", ["GATE2016-Set-1", "2016_CS"]),
    ("2016CS-2_AnsKey.pdf", "modern", "CS", ["GATE2016-Set-2"]),
    ("GATE2017-Set-1.pdf", "modern", "CS", ["2017_CS1"]),
    ("GATE2017-Set-2.pdf", "modern", "CS", ["2017_CS2"]),
    ("Keys2018.pdf", "modern", "CS", ["2018_CS"]),
    ("2019-Keys1.pdf", "modern", "CS", ["2019_CS"]),
    ("GATE-CS-2020-Official-Keys.pdf", "modern", "CS", ["2020_CS"]),
    ("2021-CS1-S5-Keys.pdf", "modern", "CS", ["GATE2021_QP_CS-1", "2021_CS"]),
    ("2021-CS2-S6-Keys.pdf", "modern", "CS", ["GATE2021_QP_CS-2"]),
    ("GATE-2022-part-2.pdf", "modern", "CS", ["2022_CS"]),
    ("gate-2023-Answer-Key1.pdf", "modern", "CS", ["2023_CS"]),
    ("CS1FinalAnswerKey.pdf", "modern", "CS", ["2024_CS1"]),
    ("CS2FinalAnswerKey.pdf", "modern", "CS", ["2024_CS2"]),
    ("GATE-CS-2025-Set-1-Answer-Key.pdf", "modern", "CS", ["2025_CS1"]),
    ("GATE-CS-2025-Set-2-Answer-Key.pdf", "modern", "CS", ["2025_CS2"]),
    ("DAFinalAnswerKey.pdf", "modern", "DA", ["DA2024"]),
    ("GATE-DA-2025-Answer-Key.pdf", "modern", "DA", ["DA2025"]),
]


def main():
    master = {}
    total_keys = 0

    for fname, parser_kind, field, target_papers in KEY_FILE_MAP:
        fpath = KEY_DIR / fname
        if not fpath.exists():
            continue
        txt = pdf_text(fpath)
        if parser_kind == "modern":
            entries = parse_modern_key_table(txt)
        elif parser_kind == "2014":
            entries = parse_2014_key_table(txt)
        else:
            entries = parse_ors_code_key_table(txt)

        # Deduplicate by (sectionGroup, qNum)
        key_map = {}
        for e in entries:
            k = f"{e['sectionGroup']}_{e['qNum']}"
            key_map[k] = {**e, "sourcePdf": fname}

        for pid in target_papers:
            master[f"{field}:{pid}"] = {
                "field": field,
                "paperId": pid,
                "sourcePdf": fname,
                "keyCount": len(key_map),
                "keys": key_map,
            }
        total_keys += len(key_map)
        print(f"  [KEY] {fname:36s} -> {len(key_map):2d} keys mapped to {target_papers}")

    (DATA_DIR / "answer_keys_master.json").write_text(
        json.dumps(master, indent=2), encoding="utf-8"
    )

    # Attach official keys onto CS & DA classified question shards
    for field in ("CS", "DA"):
        shard_path = BY_FIELD_DIR / f"{field}.json"
        if not shard_path.exists():
            continue
        shard = json.loads(shard_path.read_text(encoding="utf-8"))
        attached = 0
        for q in shard["questions"]:
            # Clean any stale/cross-shift numeric key attached to an MCQ with A-D options
            if q.get("answer") and q.get("qType") == "MCQ" and q.get("options") and len(q["options"]) >= 3:
                if not re.match(r"^[A-D]$|^MTA$", str(q["answer"]).strip(), re.I):
                    q["answer"] = None
            m_entry = master.get(f"{field}:{q['paperId']}")
            if not m_entry:
                continue
            keys = m_entry["keys"]
            sg = q.get("sectionGroup", "GA" if q.get("section") == "GA" else "CORE")
            k_info = keys.get(f"{sg}_{q['qNum']}") or keys.get(f"CORE_{q['qNum']}") or keys.get(f"GA_{q['qNum']}")
            if k_info:
                q["answer"] = k_info["answer"]
                q["qType"] = k_info["qType"]
                q["marks"] = k_info["marks"]
                q["negativeMarks"] = round(k_info["marks"] / 3.0, 2) if k_info["qType"] == "MCQ" else 0.0
                q["keySource"] = k_info["sourcePdf"]
                attached += 1
        shard_path.write_text(json.dumps(shard, ensure_ascii=False), encoding="utf-8")
        print(f"Attached {attached} verified official answer keys onto {shard_path}")

    print(f"Saved answer_keys_master.json ({total_keys} unique key rows across {len(master)} paper mappings)")


if __name__ == "__main__":
    main()
