#!/usr/bin/env python3
"""
Extract the official GATE 2027 CS & GA syllabi from Gate_Syllabus/*.pdf
into a structured, strictly-bounded JSON specification (data/syllabus_2027.json).
Nothing outside these two official syllabus PDFs is allowed in generated exams
or ML syllabus classifications.
"""

import json
import os
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SYLLABUS_DIR = ROOT / "Gate_Syllabus"
DATA_DIR = ROOT / "data"
DATA_DIR.mkdir(parents=True, exist_ok=True)


def run_pdftotext(pdf_path: Path) -> str:
    res = subprocess.run(
        ["pdftotext", "-layout", str(pdf_path), "-"],
        capture_output=True,
        text=True,
        check=True,
    )
    return res.stdout


# Canonical GATE 2027 keywords & subtopic descriptors strictly derived from
# CS_GATE2027_Syllabus.pdf and GA_GATE2027_Syllabus.pdf
SECTION_METADATA = {
    "GA-1": {
        "code": "GA-1",
        "paper": "GA",
        "title": "Verbal Aptitude",
        "avgMarks": 5,
        "keywords": [
            "tense", "tenses", "article", "articles", "adjective", "adjectives",
            "preposition", "prepositions", "conjunction", "conjunctions",
            "verb-noun agreement", "parts of speech", "grammar", "vocabulary",
            "synonym", "antonym", "idiom", "idioms", "phrase", "phrases",
            "reading comprehension", "passage", "narrative sequencing",
            "sentence", "blank", "fill in the blank", "word", "meaning",
            "grammatically", "spelling", "speech", "analogy", "protagonist"
        ],
    },
    "GA-2": {
        "code": "GA-2",
        "paper": "GA",
        "title": "Quantitative Aptitude",
        "avgMarks": 5,
        "keywords": [
            "bar graph", "pie chart", "data interpretation", "table", "plot",
            "ratio", "ratios", "percentage", "percentages", "profit", "loss",
            "power", "exponent", "logarithm", "permutation", "combination",
            "series", "progression", "mensuration", "geometry", "triangle",
            "circle", "rectangle", "square", "cylinder", "cone", "sphere",
            "area", "volume", "perimeter", "average", "mean", "median", "mode",
            "speed", "distance", "time", "work", "age", "simple interest",
            "compound interest", "discount", "clock", "calendar", "elementary probability"
        ],
    },
    "GA-3": {
        "code": "GA-3",
        "paper": "GA",
        "title": "Analytical Aptitude",
        "avgMarks": 3,
        "keywords": [
            "deduction", "induction", "analogy", "numerical relation",
            "reasoning", "syllogism", "statement", "conclusion", "necessarily true",
            "puzzle", "seating", "blood relation", "direction", "coding",
            "logical", "inference", "assertion", "tournament", "knock-out",
            "enrolled", "credits", "if and only if", "student", "teacher"
        ],
    },
    "GA-4": {
        "code": "GA-4",
        "paper": "GA",
        "title": "Spatial Aptitude",
        "avgMarks": 2,
        "keywords": [
            "transformation", "translation", "rotation", "scaling", "mirroring",
            "mirror image", "assembling", "grouping", "paper folding", "cutting",
            "pattern", "2d", "3d", "tile", "cube", "unfolded", "folded",
            "transparent sheet", "shape", "orientation", "overlap", "shaded",
            "symmetry", "reflection", "figure"
        ],
    },
    "CS-1": {
        "code": "CS-1",
        "paper": "CS",
        "title": "Engineering Mathematics",
        "avgMarks": 13,
        "keywords": [
            "propositional logic", "first order logic", "predicate", "quantifier",
            "tautology", "satisfiable", "valid", "set", "relation", "equivalence",
            "partial order", "poset", "lattice", "hasse", "function", "bijection",
            "injection", "surjection", "monoid", "group", "abelian", "subgroup",
            "graph", "connectivity", "matching", "bipartite", "chromatic", "colouring",
            "coloring", "planar", "euler", "hamiltonian", "combinatorics", "counting",
            "pigeonhole", "recurrence relation", "generating function", "matrix",
            "matrices", "determinant", "rank", "linear equation", "eigenvalue",
            "eigenvector", "lu decomposition", "limit", "continuity", "differentiability",
            "maxima", "minima", "mean value theorem", "integration", "integral",
            "derivative", "random variable", "uniform", "normal", "exponential",
            "poisson", "binomial", "standard deviation", "variance", "conditional probability",
            "bayes theorem", "expectation", "p(x)", "covariance"
        ],
    },
    "CS-2": {
        "code": "CS-2",
        "paper": "CS",
        "title": "Digital Logic",
        "avgMarks": 5,
        "keywords": [
            "boolean algebra", "minimization", "karnaugh", "k-map", "minterm",
            "maxterm", "sop", "pos", "implicant", "quine-mccluskey", "tabular method",
            "combinational", "multiplexer", "mux", "decoder", "encoder", "adder",
            "half adder", "full adder", "comparator", "sequential", "flip-flop",
            "flip flop", "d-flip", "jk", "sr", "t-flip", "latch", "counter",
            "shift register", "ripple", "synchronous", "state machine", "fsm",
            "number representation", "2's complement", "two's complement",
            "1's complement", "fixed point", "floating point", "ieee 754",
            "mantissa", "exponent", "hexadecimal", "octal", "binary", "nand",
            "nor", "xor", "xnor", "logic gate", "propagation delay", "carry lookahead"
        ],
    },
    "CS-3": {
        "code": "CS-3",
        "paper": "CS",
        "title": "Computer Organization and Architecture",
        "avgMarks": 8,
        "keywords": [
            "instruction set", "addressing mode", "immediate", "indirect",
            "indexed", "pc-relative", "alu", "control unit", "hardwired",
            "microprogrammed", "horizontal", "vertical", "memory hierarchy",
            "cache", "direct mapped", "set associative", "fully associative",
            "hit ratio", "miss penalty", "write back", "write through",
            "tag bits", "block size", "cache line", "i/o interface", "interrupt",
            "dma", "cycle stealing", "burst mode", "pipelining", "pipeline",
            "hazard", "raw", "war", "waw", "data hazard", "control hazard",
            "structural hazard", "stall", "branch prediction", "speedup",
            "cpi", "mips", "register", "program counter", "opcode", "endian"
        ],
    },
    "CS-4": {
        "code": "CS-4",
        "paper": "CS",
        "title": "Programming and Data Structures",
        "avgMarks": 10,
        "keywords": [
            "c program", "printf", "scanf", "pointer", "pointers", "malloc",
            "calloc", "struct", "union", "recursion", "recursive", "static",
            "extern", "array", "stack", "postfix", "prefix", "infix", "queue",
            "circular queue", "linked list", "doubly linked", "singly linked",
            "tree", "binary tree", "binary search tree", "bst", "avl",
            "preorder", "inorder", "postorder", "traversal", "binary heap",
            "min-heap", "max-heap", "priority queue", "graph representation",
            "adjacency", "main()", "int ", "char ", "return 0", "sizeof",
            "fork()", "segmentation"
        ],
    },
    "CS-5": {
        "code": "CS-5",
        "paper": "CS",
        "title": "Algorithms",
        "avgMarks": 8,
        "keywords": [
            "searching", "binary search", "sorting", "quicksort", "mergesort",
            "heapsort", "insertion sort", "counting sort", "radix sort",
            "hashing", "hash table", "linear probing", "chaining", "collision",
            "asymptotic", "big-o", "omega", "theta", "time complexity",
            "space complexity", "worst case", "master theorem", "greedy",
            "huffman", "knapsack", "activity selection", "dynamic programming",
            "lcs", "longest common subsequence", "matrix chain", "floyd-warshall",
            "bellman-ford", "divide-and-conquer", "divide and conquer",
            "bfs", "dfs", "breadth first", "depth first", "topological sort",
            "strongly connected", "minimum spanning tree", "mst", "kruskal",
            "prim", "shortest path", "dijkstra", "articulation point", "bridge"
        ],
    },
    "CS-6": {
        "code": "CS-6",
        "paper": "CS",
        "title": "Theory of Computation",
        "avgMarks": 8,
        "keywords": [
            "regular expression", "finite automata", "dfa", "nfa", "epsilon-nfa",
            "mealy", "moore", "myhill-nerode", "context-free grammar", "cfg",
            "chomsky normal form", "cnf", "greibach", "ambiguous", "push-down automata",
            "pda", "dpda", "npda", "regular language", "context-free language",
            "cfl", "csl", "pumping lemma", "closure properties", "turing machine",
            "decidable", "undecidable", "undecidability", "recursively enumerable",
            "recursive language", "halting problem", "rice's theorem", "reduction",
            "countably infinite", "alphabet", "kleene star"
        ],
    },
    "CS-7": {
        "code": "CS-7",
        "paper": "CS",
        "title": "Compiler Design",
        "avgMarks": 5,
        "keywords": [
            "lexical analysis", "token", "lexer", "parsing", "parser", "ll(1)",
            "lr(0)", "slr(1)", "lalr(1)", "lr(1)", "shift-reduce", "first(",
            "follow(", "predictive parsing", "left recursion", "left factoring",
            "syntax-directed translation", "sdt", "synthesized attribute",
            "inherited attribute", "s-attributed", "l-attributed", "runtime environment",
            "activation record", "static scoping", "dynamic scoping",
            "intermediate code", "three-address code", "tac", "quadruple",
            "triple", "basic block", "control flow graph", "local optimisation",
            "local optimization", "data flow analysis", "constant propagation",
            "liveness analysis", "live variable", "common sub expression",
            "common subexpression", "dead code", "peephole", "reaching definitions"
        ],
    },
    "CS-8": {
        "code": "CS-8",
        "paper": "CS",
        "title": "Operating System",
        "avgMarks": 9,
        "keywords": [
            "system call", "process", "pcb", "context switch", "thread",
            "user-level thread", "kernel-level thread", "inter-process communication",
            "ipc", "concurrency", "synchronization", "semaphore", "mutex",
            "critical section", "peterson", "test-and-set", "producer-consumer",
            "reader-writer", "dining philosophers", "deadlock", "banker's algorithm",
            "resource allocation graph", "hold and wait", "cpu scheduling",
            "fcfs", "sjf", "srtf", "round robin", "turnaround time", "waiting time",
            "disk scheduling", "sstf", "scan", "c-scan", "memory management",
            "paging", "segmentation", "page table", "tlb", "effective access time",
            "virtual memory", "page fault", "lru", "fifo", "optimal", "belady",
            "thrashing", "file system", "inode", "indexed allocation", "fat"
        ],
    },
    "CS-9": {
        "code": "CS-9",
        "paper": "CS",
        "title": "Databases",
        "avgMarks": 8,
        "keywords": [
            "er-model", "er model", "entity", "relationship", "cardinality",
            "weak entity", "relational model", "relational algebra", "join",
            "natural join", "projection", "selection", "division", "tuple calculus",
            "domain calculus", "sql", "select", "group by", "having", "order by",
            "nested query", "exists", "integrity constraint", "primary key",
            "foreign key", "candidate key", "superkey", "functional dependency",
            "armstrong", "closure", "normal form", "1nf", "2nf", "3nf", "bcnf",
            "lossless", "dependency preserving", "file organization", "indexing",
            "b-tree", "b+ tree", "b+tree", "dense index", "sparse index",
            "transaction", "acid", "concurrency control", "serializability",
            "conflict serializable", "view serializable", "precedence graph",
            "2pl", "two-phase locking", "strict 2pl", "timestamp", "recoverability"
        ],
    },
    "CS-10": {
        "code": "CS-10",
        "paper": "CS",
        "title": "Computer Networks",
        "avgMarks": 8,
        "keywords": [
            "osi", "layering", "tcp/ip", "circuit switching", "packet switching",
            "virtual circuit", "propagation delay", "transmission delay",
            "bandwidth-delay", "data link layer", "crc", "cyclic redundancy",
            "hamming", "checksum", "stop-and-wait", "go-back-n", "selective repeat",
            "sliding window", "medium access control", "mac", "aloha", "csma/cd",
            "ethernet", "backoff", "distance vector", "bellman", "count to infinity",
            "link state", "ospf", "rip", "ipv4", "fragmentation", "mf bit",
            "fragment offset", "mtu", "subnet", "cidr", "subnet mask",
            "supernetting", "nat", "network address translation", "arp", "icmp",
            "tcp", "three-way handshake", "flow control", "rwnd", "cwnd",
            "congestion control", "slow start", "aimd", "udp", "socket api",
            "dns", "http", "persistent", "non-persistent"
        ],
    },
}

# Topics historically seen in very old GATE papers or related CS exams that are
# STRICTLY OUTSIDE the GATE 2027 CS & GA Syllabus PDFs
OUT_OF_SYLLABUS_RULES = [
    {
        "topic": "Software Engineering & Testing (Removed from GATE CS)",
        "patterns": [
            "cocomo", "cyclomatic complexity", "waterfall model", "spiral model",
            "software engineering", "sdlc", "black box testing", "white box testing",
            "equivalence partitioning", "boundary value analysis", "function point",
            "coupling and cohesion", "srs document", "mutation testing",
            "regression testing", "unit testing", "integration testing",
            "capability maturity model", "cmm level"
        ],
    },
    {
        "topic": "Web Technologies & Markup Languages (Outside GATE 2027)",
        "patterns": [
            "html tag", "xml schema", "dtd", "xslt", "javascript", "css selector",
            "soap envelope", "wsdl", "dom parser", "cgi script", "servlet"
        ],
    },
    {
        "topic": "Computer Graphics & Image Processing (Outside GATE 2027)",
        "patterns": [
            "bresenham", "dda line", "cohen-sutherland", "bezier curve",
            "phong shading", "gouraud shading", "z-buffer", "ray tracing",
            "clipping algorithm", "scan-line polygon"
        ],
    },
    {
        "topic": "Artificial Intelligence & Machine Learning Theory (Outside GATE CS; in DA paper)",
        "patterns": [
            "minimax alpha-beta", "a* heuristic", "backpropagation",
            "gradient descent", "support vector machine", "k-means clustering",
            "random forest", "neural network weights", "convolutional layer"
        ],
    },
    {
        "topic": "Cryptography & Network Security Protocols (Outside GATE 2027 CS-10)",
        "patterns": [
            "rsa algorithm", "diffie-hellman", "aes encryption", "des cipher",
            "digital signature", "sha-256", "kerberos", "public key infrastructure",
            "caesar cipher", "elliptic curve cryptography"
        ],
    },
    {
        "topic": "Theory of Complexity Classes NP/NP-Complete/NP-Hard & Microprocessor 8085",
        "patterns": [
            "8085 microprocessor", "8086 assembly", "mvi a", "lxi h", "daa instruction",
            "pin diagram of 8085", "programmable interrupt controller 8259"
        ],
    },
]


def parse_syllabus_pdf(pdf_path: Path, paper_type: str):
    raw = run_pdftotext(pdf_path)
    # Clean header/footer noise
    lines = []
    for line in raw.splitlines():
        s = line.strip()
        if not s:
            continue
        if s.startswith("GATE 2027") or "Organizing Institute" in s:
            continue
        if s in ("CS", "GA", "Computer Science and Information Technology", "General Aptitude"):
            continue
        lines.append(s)

    sections = []
    current = None
    for line in lines:
        m = re.match(r"^Section\s+(\d+)\s*:\s*(.*)$", line)
        if m:
            if current:
                sections.append(current)
            sec_num = m.group(1)
            code = f"{paper_type}-{sec_num}"
            rest_title = m.group(2).strip()
            current = {
                "code": code,
                "sectionNumber": int(sec_num),
                "paper": paper_type,
                "title": rest_title,
                "rawLines": [],
            }
        elif current:
            if not current["title"] and len(current["rawLines"]) == 0:
                current["title"] = line
            else:
                current["rawLines"].append(line)

    if current:
        sections.append(current)

    structured = []
    for sec in sections:
        code = sec["code"]
        meta = SECTION_METADATA.get(code, {})
        raw_text = " ".join(sec["rawLines"])
        # Split subtopics cleanly by period or semicolon
        subtopics = []
        for chunk in re.split(r"\.\s+|\n", raw_text):
            chunk = chunk.strip(" .")
            if not chunk:
                continue
            if ":" in chunk:
                head, tail = chunk.split(":", 1)
                items = [x.strip(" .") for x in re.split(r",|;", tail) if x.strip(" .")]
                subtopics.append({"name": head.strip(), "topics": items})
            else:
                items = [x.strip(" .") for x in re.split(r",|;", chunk) if x.strip(" .")]
                subtopics.append({"name": items[0] if items else chunk, "topics": items})

        structured.append({
            "code": code,
            "paper": paper_type,
            "sectionNumber": sec["sectionNumber"],
            "title": meta.get("title", sec["title"]),
            "officialDescription": raw_text,
            "subtopics": subtopics,
            "avgMarks": meta.get("avgMarks", 5),
            "keywords": meta.get("keywords", []),
        })
    return structured


def main():
    cs_pdf = SYLLABUS_DIR / "CS_GATE2027_Syllabus.pdf"
    ga_pdf = SYLLABUS_DIR / "GA_GATE2027_Syllabus.pdf"

    ga_sections = parse_syllabus_pdf(ga_pdf, "GA")
    cs_sections = parse_syllabus_pdf(cs_pdf, "CS")

    syllabus = {
        "exam": "GATE 2027",
        "paperCode": "CS",
        "paperName": "Computer Science and Information Technology",
        "organizingInstitute": "Indian Institute of Technology Madras",
        "totalMarks": 100,
        "totalQuestions": 65,
        "durationMinutes": 180,
        "strictBoundaryPolicy": (
            "All mock questions, practice drills, and ML syllabus predictions are strictly "
            "bounded to the official GATE 2027 CS & GA syllabus PDFs. Topics outside these "
            "14 official sections (GA-1..GA-4 and CS-1..CS-10) are rejected by the syllabus gate."
        ),
        "marksDistribution": {
            "GA": {"questions": 10, "marks": 15, "breakdown": "5x1-mark + 5x2-mark"},
            "CS": {"questions": 55, "marks": 85, "breakdown": "25x1-mark + 30x2-mark (incl. Engg Math ~13 marks)"},
        },
        "sections": ga_sections + cs_sections,
        "outOfSyllabusRules": OUT_OF_SYLLABUS_RULES,
    }

    out_path = DATA_DIR / "syllabus_2027.json"
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(syllabus, f, indent=2, ensure_ascii=False)

    print(f"Extracted {len(ga_sections)} GA sections + {len(cs_sections)} CS sections -> {out_path}")
    for s in syllabus["sections"]:
        print(f"  [{s['code']}] {s['title']} ({s['avgMarks']} avg marks) - {len(s['subtopics'])} subtopic groups")


if __name__ == "__main__":
    main()
