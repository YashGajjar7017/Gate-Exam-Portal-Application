#!/usr/bin/env node
/**
 * Extract all GATE PDF papers across all 35 branch folders in Gate_Papers_Download/
 * into data/extracted_fields/<FIELD>/<paperId>.txt using `pdftotext`.
 * Reuses existing OCR outputs in data/extracted_papers/ for CS.
 */

import { execFile } from "node:child_process";
import { promisify } from "node:util";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PDF_ROOT = path.join(ROOT, "Gate_Papers_Download");
const LEGACY_CS_TXT = path.join(ROOT, "data", "extracted_papers");
const OUT_ROOT = path.join(ROOT, "data", "extracted_fields");

const FIELD_NAMES = {
  AE: "Aerospace Engineering",
  AG: "Agricultural Engineering",
  AR: "Architecture and Planning",
  BM: "Biomedical Engineering",
  BT: "Biotechnology",
  CE: "Civil Engineering",
  CH: "Chemical Engineering",
  CS: "Computer Science & IT",
  CY: "Chemistry",
  DA: "Data Science & Artificial Intelligence",
  EC: "Electronics and Communication Engineering",
  EE: "Electrical Engineering",
  ES: "Environmental Science & Engineering",
  EY: "Ecology and Evolution",
  GE: "Geomatics Engineering",
  GG: "Geology and Geophysics",
  IN: "Instrumentation Engineering",
  MA: "Mathematics",
  ME: "Mechanical Engineering",
  MN: "Mining Engineering",
  MT: "Metallurgical Engineering",
  NM: "Naval Architecture & Marine Engineering",
  PE: "Petroleum Engineering",
  PH: "Physics",
  PI: "Production and Industrial Engineering",
  ST: "Statistics",
  TF: "Textile Engineering and Fibre Science",
  XE: "Engineering Sciences",
  "XH-C1": "Humanities & Social Sciences — Economics",
  "XH-C2": "Humanities & Social Sciences — English",
  "XH-C3": "Humanities & Social Sciences — Linguistics",
  "XH-C4": "Humanities & Social Sciences — Philosophy",
  "XH-C5": "Humanities & Social Sciences — Psychology",
  "XH-C6": "Humanities & Social Sciences — Sociology",
  XL: "Life Sciences",
};

async function extractNative(pdfPath) {
  try {
    const { stdout } = await execFileAsync("pdftotext", ["-layout", pdfPath, "-"], {
      maxBuffer: 40 * 1024 * 1024,
    });
    return stdout;
  } catch {
    return "";
  }
}

async function getPages(pdfPath) {
  try {
    const { stdout } = await execFileAsync("pdfinfo", [pdfPath]);
    const m = stdout.match(/Pages:\s+(\d+)/);
    return m ? Number(m[1]) : 0;
  } catch {
    return 0;
  }
}

async function main() {
  await fs.mkdir(OUT_ROOT, { recursive: true });
  const entries = await fs.readdir(PDF_ROOT, { withFileTypes: true });
  const dirs = entries
    .filter((e) => e.isDirectory() && e.name !== "Computer Science")
    .map((e) => e.name)
    .sort();

  const manifest = [];

  for (const field of dirs) {
    const fieldDir = path.join(PDF_ROOT, field);
    const outFieldDir = path.join(OUT_ROOT, field);
    await fs.mkdir(outFieldDir, { recursive: true });

    const files = (await fs.readdir(fieldDir))
      .filter((f) => f.toLowerCase().endsWith(".pdf"))
      .sort();

    let textOk = 0;
    let partialCount = 0;

    // Process in batches of 6
    for (let i = 0; i < files.length; i += 6) {
      const batch = files.slice(i, i + 6);
      await Promise.all(
        batch.map(async (file) => {
          const paperId = file.replace(/\.pdf$/i, "");
          const pdfPath = path.join(fieldDir, file);
          const outPath = path.join(outFieldDir, `${paperId}.txt`);

          // Reuse high-quality OCR text for CS if available
          if (field === "CS") {
            const legacyTxt = path.join(LEGACY_CS_TXT, `${paperId}.txt`);
            try {
              const content = await fs.readFile(legacyTxt, "utf-8");
              if (content.length > 5000) {
                await fs.writeFile(outPath, content, "utf-8");
                const pages = await getPages(pdfPath);
                textOk += 1;
                manifest.push({
                  field,
                  fieldName: FIELD_NAMES[field] || field,
                  paperId,
                  file,
                  pages,
                  method: "ocr+pdftotext",
                  chars: content.length,
                });
                return;
              }
            } catch {
              // fallback
            }
          }

          const [pages, txt] = await Promise.all([getPages(pdfPath), extractNative(pdfPath)]);
          const nonWs = txt.replace(/\s+/g, "").length;
          const method = pages > 0 && nonWs / pages >= 200 ? "pdftotext" : "image-only";
          if (method === "pdftotext") textOk += 1;
          else partialCount += 1;

          await fs.writeFile(outPath, txt, "utf-8");
          manifest.push({
            field,
            fieldName: FIELD_NAMES[field] || field,
            paperId,
            file,
            pages,
            method,
            chars: txt.length,
          });
        })
      );
    }

    console.log(`[${field.padEnd(5)}] ${files.length} PDFs -> ${textOk} text-rich, ${partialCount} image-only`);
  }

  manifest.sort((a, b) => a.field.localeCompare(b.field) || a.paperId.localeCompare(b.paperId));
  await fs.writeFile(path.join(OUT_ROOT, "_manifest.json"), JSON.stringify(manifest, null, 2));
  console.log(`\nDone! Extracted ${manifest.length} papers across ${dirs.length} fields -> ${OUT_ROOT}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
