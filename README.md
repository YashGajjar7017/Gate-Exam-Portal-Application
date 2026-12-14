# GATE 2027 Exam Center & ML Preparation Studio

Full-stack **MERN (MongoDB, Express, React, Node.js) + Electron + Vite** desktop & web application for GATE Computer Science & Information Technology (`CS`) and General Aptitude (`GA`) preparation.

## Key Features

1. **Authentic GATE 2027 Original Exam Center (TCS iON CBT Simulator)**
   - Replicates the official IIT Madras GATE 2027 CBT screen layout (`General Aptitude` + `CS 1 Computer Science` tabs, live 180-minute countdown timer, 5-state Question Palette, Mark for Review & Next, Save & Next, Clear Response, Instructions & Question Paper modals, Fullscreen toggle).
   - Built-in **Official Scientific Calculator** (`sin/cos/tan/log/ln/x^y/sqrt/n!/Deg-Rad/Memory`) and **NAT Virtual Numeric Keypad**.
   - Official GATE marking scheme (`+1 / -1/3` for 1-mark MCQ, `+2 / -2/3` for 2-mark MCQ, `0` negative marking for MSQ & NAT).

2. **25-Year GATE PDF-to-Text + OCR Pipeline (`Gate_Papers_Download/`)**
   - Extracts all 24 GATE CS PDF papers (2007–2026) into plain `.txt` files (`data/extracted_papers/`) using `pdftotext` for digital PDFs and `pdftoppm` + `tesseract.js` OCR for scanned papers.

3. **High-Accuracy ML Ensemble & Strict GATE 2027 Syllabus Boundary**
   - Extracts the official syllabus from `Gate_Syllabus/CS_GATE2027_Syllabus.pdf` and `Gate_Syllabus/GA_GATE2027_Syllabus.pdf`.
   - Trains a **Word (1–2g) + Char (3–4g) TF-IDF + Multinomial Naive Bayes + L2-Regularized Logistic Regression (L-BFGS-B) + Cosine Centroid** ensemble (`ml_engine/train_model.py`).
   - Enforces a strict **Out-of-Syllabus Gate** so topics outside the 14 official GATE 2027 sections (e.g., Software Engineering, Web Tech, Computer Graphics, Cryptography, 8085) are blocked from exam generation.

4. **Home Page Preparation Procedure & Contents**
   - 5-phase interactive GATE 2027 preparation roadmap with MongoDB-persisted progress and complete 100-mark contents directory.

5. **Apple Liquid Glass Prism UI & Paper-Style CSS**
   - Frosted prismatic glassmorphism studio (`client/src/styles/glassPrism.css`) paired with academic exam-booklet sheet CSS (`client/src/styles/paperSheet.css`) for reading & printing past papers.

## Running the App

```bash
# Run PDF extraction + parsing + ML training pipeline
npm run pipeline

# Start Express/MongoDB backend + Vite frontend in dev mode
npm run dev

# Or launch inside Electron desktop app
npm run dev:electron

# Build production frontend and run Electron
npm run start:electron
```
