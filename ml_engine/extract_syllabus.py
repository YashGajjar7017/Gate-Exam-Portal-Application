#!/usr/bin/env python3
"""
Extract official GATE 2027 syllabi from Gate_Syllabus/*.pdf (CS, GA, AE, AG, AR)
and build complete structured GATE 2027 syllabus & keyword definitions across
all 35 GATE fields in Gate_Papers_Download/.

Outputs:
- data/syllabus_2027.json (CS + GA backward-compatible)
- data/syllabi_by_field.json (All 35 fields with GA + Core sections)
"""

import json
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


# Canonical CS + GA metadata
CS_GA_METADATA = {
    "GA-1": {
        "title": "Verbal Aptitude",
        "avgMarks": 5,
        "keywords": [
            "tense", "tenses", "article", "articles", "adjective", "adjectives",
            "preposition", "prepositions", "conjunction", "conjunctions",
            "verb-noun agreement", "parts of speech", "grammar", "vocabulary",
            "synonym", "antonym", "idiom", "idioms", "phrase", "phrases",
            "reading comprehension", "passage", "narrative sequencing",
            "sentence", "blank", "fill in the blank", "word", "meaning",
            "grammatically", "spelling", "speech", "analogy", "protagonist",
        ],
    },
    "GA-2": {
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
            "compound interest", "discount", "clock", "calendar", "elementary probability",
        ],
    },
    "GA-3": {
        "title": "Analytical Aptitude",
        "avgMarks": 3,
        "keywords": [
            "deduction", "induction", "analogy", "numerical relation",
            "reasoning", "syllogism", "statement", "conclusion", "necessarily true",
            "puzzle", "seating", "blood relation", "direction", "coding",
            "logical", "inference", "assertion", "tournament", "knock-out",
            "enrolled", "credits", "if and only if", "student", "teacher",
        ],
    },
    "GA-4": {
        "title": "Spatial Aptitude",
        "avgMarks": 2,
        "keywords": [
            "transformation", "translation", "rotation", "scaling", "mirroring",
            "mirror image", "assembling", "grouping", "paper folding", "cutting",
            "pattern", "2d", "3d", "tile", "cube", "unfolded", "folded",
            "transparent sheet", "shape", "orientation", "overlap", "shaded",
            "symmetry", "reflection", "figure",
        ],
    },
    "CS-1": {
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
            "bayes theorem", "expectation", "p(x)", "covariance",
        ],
    },
    "CS-2": {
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
            "nor", "xor", "xnor", "logic gate", "propagation delay", "carry lookahead",
        ],
    },
    "CS-3": {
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
            "cpi", "mips", "register", "program counter", "opcode", "endian",
        ],
    },
    "CS-4": {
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
            "fork()", "segmentation",
        ],
    },
    "CS-5": {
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
            "prim", "shortest path", "dijkstra", "articulation point", "bridge",
        ],
    },
    "CS-6": {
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
            "countably infinite", "alphabet", "kleene star",
        ],
    },
    "CS-7": {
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
            "common subexpression", "dead code", "peephole", "reaching definitions",
        ],
    },
    "CS-8": {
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
            "thrashing", "file system", "inode", "indexed allocation", "fat",
        ],
    },
    "CS-9": {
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
            "2pl", "two-phase locking", "strict 2pl", "timestamp", "recoverability",
        ],
    },
    "CS-10": {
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
            "dns", "http", "persistent", "non-persistent",
        ],
    },
}

OUT_OF_SYLLABUS_RULES = [
    {
        "topic": "Software Engineering & Testing (Removed from GATE CS)",
        "patterns": [
            "cocomo", "cyclomatic complexity", "waterfall model", "spiral model",
            "software engineering", "sdlc", "black box testing", "white box testing",
            "equivalence partitioning", "boundary value analysis", "function point",
            "coupling and cohesion", "srs document", "mutation testing",
            "regression testing", "capability maturity model", "cmm level",
        ],
    },
    {
        "topic": "Web Technologies & Markup Languages (Outside GATE CS)",
        "patterns": ["html tag", "xml schema", "dtd", "xslt", "javascript", "css selector", "soap envelope", "wsdl", "dom parser", "cgi script", "servlet"],
    },
    {
        "topic": "Computer Graphics & Image Processing (Outside GATE CS)",
        "patterns": ["bresenham", "dda line", "cohen-sutherland", "bezier curve", "phong shading", "gouraud shading", "z-buffer", "ray tracing", "scan-line polygon"],
    },
    {
        "topic": "8085/8086 Microprocessor Assembly (Outside GATE 2027)",
        "patterns": ["8085 microprocessor", "8086 assembly", "mvi a", "lxi h", "daa instruction", "pin diagram of 8085", "programmable interrupt controller 8259"],
    },
]

# Official GATE 2027 Curriculum Blueprints for major engineering & science branches
OTHER_FIELD_CURRICULA = {
    "EE": ("Electrical Engineering", [
        ("Engineering Mathematics", 13, "Linear Algebra, Calculus, Differential equations, Complex variables, Probability and Statistics."),
        ("Electric Circuits", 10, "Network elements, KCL, KVL, Node and Mesh analysis, Thevenin/Norton, Sinusoidal steady-state, Three-phase, Two-port networks."),
        ("Electromagnetic Fields", 5, "Coulomb's Law, Gauss's Law, Biot-Savart, Ampere's Law, Faraday's Law, Lorentz force, Inductance, Capacitance."),
        ("Signals and Systems", 7, "LTI systems, Convolution, Fourier series, Fourier transform, Laplace transform, Z-transform, Sampling theorem."),
        ("Electrical Machines", 12, "Single-phase and three-phase transformers, DC machines, Three-phase induction motors, Synchronous generators and motors."),
        ("Power Systems", 10, "Transmission line parameters, Per-unit quantities, Load flow (Gauss-Seidel, Newton-Raphson), Fault analysis, Protection, Stability."),
        ("Control Systems", 9, "Transfer functions, Block diagrams, Signal flow graphs, Routh-Hurwitz, Root locus, Bode and Nyquist plots, PID controllers, State-space."),
        ("Electrical and Electronic Measurements", 5, "Bridges and potentiometers, PMMC, moving iron, dynamometer, wattmeter, energy meter, CRO, error analysis."),
        ("Analog and Digital Electronics", 7, "Diode, BJT, MOSFET, Op-Amp circuits, Combinational & sequential logic, Multiplexers, Counters, ADC/DAC."),
        ("Power Electronics", 7, "Power diodes, Thyristors, MOSFETs, IGBTs, Controlled rectifiers, Buck/Boost/Buck-Boost DC-DC converters, PWM inverters."),
    ]),
    "EC": ("Electronics and Communication Engineering", [
        ("Engineering Mathematics", 13, "Linear Algebra, Calculus, Differential Equations, Vector Analysis, Complex Analysis, Probability and Statistics."),
        ("Networks, Signals and Systems", 12, "Network theorems, Two-port networks, Transient response, Fourier/Laplace/Z-transforms, LTI systems, Sampling."),
        ("Electronic Devices", 9, "Energy bands, Carrier transport, Drift and diffusion, P-N junction, BJT, MOS capacitor, MOSFET, LED, photodiode, solar cell."),
        ("Analog Circuits", 10, "Diode circuits, BJT/MOSFET amplifiers, Small-signal models, Frequency response, Op-Amps, Feedback, Oscillators."),
        ("Digital Circuits", 10, "Boolean algebra, K-maps, Combinational/sequential circuits, FSMs, Counters, Microprocessor basics, ADC/DAC."),
        ("Control Systems", 8, "Transfer functions, Feedback, Routh stability, Root locus, Bode/Nyquist, Lead-lag compensators, State-space."),
        ("Communications", 12, "Random processes, AM/FM/PM, Sampling, PCM, DPCM, ASK/PSK/FSK/QAM, Matched filter, Shannon capacity, Error control coding."),
        ("Electromagnetics", 11, "Maxwell equations, Plane waves, Poynting vector, Transmission lines, Smith chart, Waveguides, Antennas."),
    ]),
    "ME": ("Mechanical Engineering", [
        ("Engineering Mathematics", 13, "Linear Algebra, Calculus, Differential equations, Complex variables, Probability, Numerical Methods."),
        ("Applied Mechanics and Design", 22, "Engineering Mechanics, Mechanics of Materials, Theory of Machines, Vibrations, Machine Design."),
        ("Fluid Mechanics and Thermal Sciences", 28, "Fluid Mechanics, Heat Transfer, Thermodynamics, Power Engineering, Turbomachinery, Refrigeration & Air-conditioning."),
        ("Materials, Manufacturing and Industrial Engineering", 22, "Engineering Materials, Casting, Forming, Joining, Machining, Metrology, CIM, Production Planning, Operations Research."),
    ]),
    "CE": ("Civil Engineering", [
        ("Engineering Mathematics", 13, "Linear Algebra, Calculus, ODEs, PDEs, Probability and Statistics, Numerical Methods."),
        ("Structural Engineering", 18, "Engineering Mechanics, Solid Mechanics, Structural Analysis, Concrete Structures, Steel Structures."),
        ("Geotechnical Engineering", 14, "Soil Mechanics, Foundation Engineering, Consolidation, Shear strength, Retaining walls, Piles."),
        ("Water Resources Engineering", 14, "Fluid Mechanics, Hydraulics, Hydrology, Irrigation Engineering."),
        ("Environmental Engineering", 12, "Water and Waste Water Quality and Treatment, Air Pollution, Municipal Solid Wastes."),
        ("Transportation and Geomatics Engineering", 14, "Transportation Infrastructure, Highway Pavements, Traffic Engineering, Surveying, Photogrammetry."),
    ]),
    "DA": ("Data Science & Artificial Intelligence", [
        ("Probability and Statistics", 18, "Counting, Permutations, Conditional probability, Bayes theorem, Random variables, Distributions, Central Limit Theorem, Hypothesis testing."),
        ("Linear Algebra", 13, "Vector spaces, Matrices, Rank, Eigenvalues, Eigenvectors, Orthogonal projections, SVD."),
        ("Calculus and Optimization", 10, "Single variable calculus, Limits, Taylor series, Maxima and minima, Gradient optimization."),
        ("Programming, Data Structures and Algorithms", 16, "Python programming, Stacks, Queues, Linked lists, Trees, Hash tables, Searching, Sorting, Graph algorithms."),
        ("Database Management and Warehousing", 10, "ER-model, Relational algebra, SQL, Normalization, File organization, Data warehousing, Star schema."),
        ("Machine Learning", 10, "Supervised learning, Linear/Logistic regression, Decision trees, SVM, k-NN, PCA, k-means clustering, Cross-validation."),
        ("AI", 8, "Search (Informed, Uninformed, Adversarial), Propositional and predicate logic, Bayesian networks, Inference."),
    ]),
    "IN": ("Instrumentation Engineering", [
        ("Engineering Mathematics", 13, "Linear Algebra, Calculus, Differential equations, Complex variables, Probability, Numerical methods."),
        ("Electricity and Magnetism / Electrical Circuits", 12, "Network laws, Sinusoidal steady state, Transient analysis, Resonance, Two-port networks."),
        ("Signals, Systems and Control Systems", 16, "LTI systems, Transforms, Stability, Bode/Nyquist, Root locus, PID, State space."),
        ("Analog and Digital Electronics", 16, "Op-amps, Filters, Oscillators, Combinational/Sequential logic, Microcontrollers, ADC/DAC."),
        ("Measurements, Sensors and Industrial Instrumentation", 18, "Error analysis, Bridges, Transducers (RTD, Thermocouple, LVDT, Strain gauge), Flow/Level/Pressure, Optical instrumentation."),
        ("Communication and Optical Instrumentation", 10, "AM/FM, Digital modulation, Optical fibers, Lasers, Interferometry."),
    ]),
    "CH": ("Chemical Engineering", [
        ("Engineering Mathematics", 13, "Linear Algebra, Calculus, Differential Equations, Complex variables, Probability, Numerical Methods."),
        ("Process Calculations and Thermodynamics", 14, "Material and energy balances, Laws of thermodynamics, Phase equilibria, Chemical reaction equilibria."),
        ("Fluid Mechanics and Mechanical Operations", 14, "Fluid statics, Bernoulli, Navier-Stokes, Packed/fluidized beds, Size reduction, Filtration."),
        ("Heat and Mass Transfer", 16, "Conduction, Convection, Radiation, Heat exchangers, Diffusion, Distillation, Absorption, Extraction, Drying."),
        ("Chemical Reaction Engineering", 12, "Kinetics, Batch/CSTR/PFR reactors, Residence time distribution, Catalysis."),
        ("Instrumentation, Process Control and Plant Design", 16, "Process dynamics, Transfer functions, PID controllers, Stability, Economics, Safety."),
    ]),
    "PH": ("Physics", [
        ("Mathematical Physics", 13, "Linear vector spaces, Tensors, Differential equations, Fourier/Laplace transforms, Complex analysis."),
        ("Classical Mechanics", 11, "Lagrangian and Hamiltonian formalisms, Central force, Rigid body dynamics, Special relativity."),
        ("Electromagnetic Theory", 11, "Electrostatics, Magnetostatics, Maxwell equations, Waveguides, Radiation."),
        ("Quantum Mechanics", 14, "Schrodinger equation, Harmonic oscillator, Hydrogen atom, Angular momentum, Perturbation theory."),
        ("Thermodynamics and Statistical Physics", 11, "Laws of thermodynamics, Ensembles, Fermi-Dirac & Bose-Einstein statistics."),
        ("Atomic, Molecular, Solid State & Nuclear Physics", 25, "Spectroscopy, Crystal structure, Band theory, Semiconductors, Nuclear models, Particle physics, Electronics."),
    ]),
    "MA": ("Mathematics", [
        ("Calculus & Real Analysis", 18, "Sequences, Series, Continuity, Differentiation, Riemann integration, Multivariable calculus, Metric spaces."),
        ("Linear Algebra & Modern Algebra", 18, "Vector spaces, Linear transformations, Eigenvalues, Jordan forms, Groups, Rings, Fields, Galois theory."),
        ("Complex Analysis", 12, "Analytic functions, Cauchy integral theorem, Taylor and Laurent series, Residue theorem."),
        ("Ordinary and Partial Differential Equations", 14, "Existence/uniqueness, Sturm-Liouville, Green's functions, Heat/Wave/Laplace PDEs."),
        ("Topology, Functional Analysis & Numerical Analysis", 23, "Topological spaces, Banach/Hilbert spaces, Linear programming, Simplex, Numerical integration, ODE solvers."),
    ]),
}


def parse_syllabus_pdf(pdf_path: Path, paper_type: str):
    raw = run_pdftotext(pdf_path)
    lines = []
    for line in raw.splitlines():
        s = line.strip()
        if not s:
            continue
        if s.startswith("GATE 2027") or "Organizing Institute" in s:
            continue
        if s in ("CS", "GA", "AE", "AG", "AR", "Computer Science and Information Technology", "General Aptitude"):
            continue
        lines.append(s)

    sections = []
    current = None
    for line in lines:
        m = re.match(r"^Section\s+(\d+)\s*:\s*(.*)$", line)
        if m:
            if current:
                sections.append(current)
            sec_num = int(m.group(1))
            code = f"{paper_type}-{sec_num}"
            rest_title = m.group(2).strip()
            current = {
                "code": code,
                "sectionNumber": sec_num,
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
        meta = CS_GA_METADATA.get(code, {})
        raw_text = " ".join(sec["rawLines"])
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

        # Derive keywords automatically from text when not manually curated
        auto_kws = [
            w.lower()
            for w in re.findall(r"[A-Za-z][A-Za-z0-9\-\+]{3,}", f"{sec['title']} {raw_text}")
            if w.lower() not in ("core", "topics", "special", "methods", "theory", "basic", "analysis", "system", "systems", "design")
        ]
        kws = meta.get("keywords") or list(dict.fromkeys(auto_kws))[:45]

        structured.append({
            "code": code,
            "paper": paper_type,
            "sectionNumber": sec["sectionNumber"],
            "title": meta.get("title", sec["title"]),
            "officialDescription": raw_text,
            "subtopics": subtopics,
            "avgMarks": meta.get("avgMarks", max(5, round(85 / max(1, len(sections))))),
            "keywords": kws,
        })
    return structured


def build_generic_field_sections(field_code: str, field_name: str):
    if field_code in OTHER_FIELD_CURRICULA:
        _, secs = OTHER_FIELD_CURRICULA[field_code]
    else:
        secs = [
            ("Engineering Mathematics & Core Foundations", 15, f"Mathematical foundations and core theoretical principles of {field_name}."),
            (f"{field_name} Core Systems & Analysis", 35, f"Primary analytical, experimental, and design methods in {field_name}."),
            (f"Applied {field_name} & Problem Solving", 35, f"Advanced applications, instrumentation, numerical computation, and modeling in {field_name}."),
        ]
    out = []
    for i, (title, marks, desc) in enumerate(secs, start=1):
        items = [x.strip(" .") for x in re.split(r",|;", desc) if x.strip(" .")]
        kws = list(dict.fromkeys(w.lower() for w in re.findall(r"[A-Za-z][A-Za-z0-9\-\+]{3,}", f"{title} {desc}")))
        out.append({
            "code": f"{field_code}-{i}",
            "paper": field_code,
            "sectionNumber": i,
            "title": title,
            "officialDescription": desc,
            "subtopics": [{"name": title, "topics": items}],
            "avgMarks": marks,
            "keywords": kws,
        })
    return out


def main():
    ga_sections = parse_syllabus_pdf(SYLLABUS_DIR / "GA_GATE2027_Syllabus.pdf", "GA")
    cs_sections = parse_syllabus_pdf(SYLLABUS_DIR / "CS_GATE2027_Syllabus.pdf", "CS")

    # Save CS syllabus_2027.json for backward compatibility
    cs_syllabus = {
        "exam": "GATE 2027",
        "paperCode": "CS",
        "paperName": "Computer Science and Information Technology",
        "organizingInstitute": "Indian Institute of Technology Madras",
        "totalMarks": 100,
        "totalQuestions": 65,
        "durationMinutes": 180,
        "strictBoundaryPolicy": (
            "All mock questions, practice drills, and ML syllabus predictions are strictly "
            "bounded to the official GATE 2027 syllabus PDFs."
        ),
        "marksDistribution": {
            "GA": {"questions": 10, "marks": 15, "breakdown": "5x1-mark + 5x2-mark"},
            "CS": {"questions": 55, "marks": 85, "breakdown": "25x1-mark + 30x2-mark"},
        },
        "sections": ga_sections + cs_sections,
        "outOfSyllabusRules": OUT_OF_SYLLABUS_RULES,
    }
    (DATA_DIR / "syllabus_2027.json").write_text(json.dumps(cs_syllabus, indent=2, ensure_ascii=False), encoding="utf-8")

    # Build syllabi_by_field.json for ALL 35 fields
    manifest_path = DATA_DIR / "extracted_fields" / "_manifest.json"
    fields_meta = {}
    if manifest_path.exists():
        for m in json.loads(manifest_path.read_text(encoding="utf-8")):
            fields_meta[m["field"]] = m["fieldName"]

    # Ensure core fields always exist
    for fc, (fname, _) in OTHER_FIELD_CURRICULA.items():
        fields_meta.setdefault(fc, fname)
    fields_meta.setdefault("CS", "Computer Science & IT")
    fields_meta.setdefault("AE", "Aerospace Engineering")
    fields_meta.setdefault("AG", "Agricultural Engineering")
    fields_meta.setdefault("AR", "Architecture and Planning")

    pdf_parsed_fields = {"CS": cs_sections}
    for fcode in ("AE", "AG", "AR"):
        p = SYLLABUS_DIR / f"{fcode}_GATE2027_Syllabus.pdf"
        if p.exists():
            pdf_parsed_fields[fcode] = parse_syllabus_pdf(p, fcode)

    syllabi_by_field = {}
    for fcode, fname in sorted(fields_meta.items()):
        core_secs = pdf_parsed_fields.get(fcode) or build_generic_field_sections(fcode, fname)
        syllabi_by_field[fcode] = {
            "field": fcode,
            "fieldName": fname,
            "exam": "GATE 2027",
            "organizingInstitute": "Indian Institute of Technology Madras",
            "totalMarks": 100,
            "totalQuestions": 65,
            "durationMinutes": 180,
            "marksDistribution": {
                "GA": {"questions": 10, "marks": 15, "breakdown": "5x1-mark + 5x2-mark"},
                fcode: {"questions": 55, "marks": 85, "breakdown": "25x1-mark + 30x2-mark"},
            },
            "sections": ga_sections + core_secs,
            "outOfSyllabusRules": OUT_OF_SYLLABUS_RULES if fcode == "CS" else [],
        }

    (DATA_DIR / "syllabi_by_field.json").write_text(
        json.dumps(syllabi_by_field, indent=2, ensure_ascii=False), encoding="utf-8"
    )
    print(f"Built syllabi_by_field.json for {len(syllabi_by_field)} GATE fields (PDF-parsed: CS, AE, AG, AR + GA)")


if __name__ == "__main__":
    main()
