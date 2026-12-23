#!/usr/bin/env node
/**
 * Extract all GATE CS PDF papers in Gate_Papers_Download/ into plain .txt files
 * inside data/extracted_papers/.
 *
 * - Uses native `pdftotext` when the PDF contains embedded selectable text.
 * - Uses `pdftoppm` + parallel `tesseract.js` OCR scheduler for scanned / image-based PDFs
 *   (and merges any embedded answer-key text from hybrid PDFs like 2015/2017/2020).
 */

import { execFile } from "node:child_process";
import { promisify } from "node:util";
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DOWNLOAD_ROOT = path.join(ROOT, "Gate_Papers_Download");
const OUT_DIR = path.join(ROOT, "data", "extracted_papers");

async function resolvePdfDir() {
  const csDir = path.join(DOWNLOAD_ROOT, "CS");
  try {
    const stat = await fs.stat(csDir);
    if (stat.isDirectory()) return csDir;
  } catch {
    // fallback
  }
  return DOWNLOAD_ROOT;
}

async function getPdfPages(pdfPath) {
  const { stdout } = await execFileAsync("pdfinfo", [pdfPath]);
  const m = stdout.match(/Pages:\s+(\d+)/);
  return m ? Number(m[1]) : 0;
}

async function extractTextNative(pdfPath) {
  const { stdout } = await execFileAsync("pdftotext", ["-layout", pdfPath, "-"], {
    maxBuffer: 50 * 1024 * 1024,
  });
  return stdout;
}

async function createOcrPool(concurrency = 4) {
  const { createScheduler, createWorker, PSM } = await import("tesseract.js");
  const scheduler = createScheduler();
  for (let i = 0; i < concurrency; i++) {
    const w = await createWorker("eng", 1, {
      cachePath: ROOT,
      gzip: false,
    });
    await w.setParameters({
      tessedit_pageseg_mode: PSM?.AUTO || "3",
      preserve_interword_spaces: "1",
      user_defined_dpi: "280",
    });
    scheduler.addWorker(w);
  }
  return scheduler;
}

async function preprocessImages(tmpDir) {
  const pyScript = `
import os, sys
import numpy as np
from PIL import Image, ImageOps, ImageEnhance, ImageFilter

d = sys.argv[1]
for fn in sorted(os.listdir(d)):
    if not fn.endswith(".png"):
        continue
    p = os.path.join(d, fn)
    with Image.open(p) as im:
        g = im.convert("L")
        g = ImageOps.autocontrast(g, cutoff=1)
        g = ImageEnhance.Contrast(g).enhance(1.65)
        g = g.filter(ImageFilter.UnsharpMask(radius=1.5, percent=175, threshold=3))
        arr = np.asarray(g, dtype=np.uint8)
        # Clean light-gray background noise (watermarks / scan smudges) while keeping crisp anti-aliased text
        bg_mask = arr > 218
        arr = np.where(bg_mask, 255, arr)
        Image.fromarray(arr, mode="L").save(p)
`;
  await execFileAsync("python3", ["-c", pyScript, tmpDir], {
    maxBuffer: 10 * 1024 * 1024,
  });
}

function cleanOcrText(raw) {
  const lines = raw.split(/\r?\n/);
  const cleaned = [];
  for (let line of lines) {
    // Strip random non-ASCII OCR symbols while keeping math & punctuation
    line = line
      .replace(/[^\x20-\x7E\t°±×÷≤≥≠≈∈∉∪∩⊂⊆∀∃→⇒↔αβγδεθλμπσφωΩ∑∏∫√∞]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (!line) continue;

    // Fix common GATE OCR option & question-number misprints
    line = line
      .replace(/\bQNo\.?\s*t\b/gi, "QNo.1")
      .replace(/\b(?:aMNo|qNo|QNo|@.No|a\.No)\s*\.?\s*(\d+)/gi, "QNo.$1")
      .replace(/\bQ\s*\.\s*(\d+)/g, "Q.$1")
      .replace(/(?:^|\s)\(4\)\s+/g, " (A) ")
      .replace(/(?:^|\s)\(8\)\s+/g, " (B) ")
      .replace(/(?:^|\s)\(0\)\s+/g, " (D) ")
      .replace(/\b(?:kio|ki)\/h\b/gi, "km/h")
      .replace(/\bt0\b/g, "to")
      .replace(/\btobe\b/g, "to be")
      .replace(/\barc of\b/g, "are of")
      .replace(/\bwilh\b/g, "with")
      .replace(/\beuch\b/g, "each")
      .replace(/\bcary\b/g, "carry")
      .replace(/\bfollowing\s+slatements\b/gi, "following statements")
      .replace(/\bcomplcxity\b/gi, "complexity")
      .replace(/\balgorilhm\b/gi, "algorithm");

    // Drop pure-noise lines (keep Q.1..Q.85, option markers, numbers)
    const alnum = (line.match(/[A-Za-z0-9]/g) || []).length;
    const ratio = alnum / Math.max(1, line.length);
    if (line.length <= 2 && !/^[A-D0-9]+$/.test(line)) continue;
    if (line.length > 4 && ratio < 0.35 && !/[0-9=+\-*/<>]/.test(line)) continue;

    cleaned.push(line);
  }
  return cleaned.join("\n");
}

async function ocrPdf(scheduler, pdfPath, paperId, existingText) {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), `gate-ocr-${paperId}-`));
  try {
    await execFileAsync("pdftoppm", ["-png", "-gray", "-r", "280", pdfPath, path.join(tmpDir, "page")], {
      maxBuffer: 25 * 1024 * 1024,
    });
    await preprocessImages(tmpDir).catch(() => {});
    const files = (await fs.readdir(tmpDir))
      .filter((f) => f.endsWith(".png"))
      .sort();

    let done = 0;
    const results = await Promise.all(
      files.map(async (f, idx) => {
        const imgPath = path.join(tmpDir, f);
        const { data } = await scheduler.addJob("recognize", imgPath);
        done += 1;
        if (done % 15 === 0 || done === files.length) {
          console.log(`  [OCR ${paperId}] ${done}/${files.length} pages`);
        }
        const cleanedPage = cleanOcrText(data.text || "");
        return `--- PAGE ${idx + 1} ---\n${cleanedPage}`;
      })
    );

    let combined = results.join("\n\n");
    if (existingText && existingText.trim().length > 200) {
      combined += `\n\n=== EMBEDDED PDF TEXT / KEYS ===\n${existingText.trim()}\n`;
    }
    return combined;
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const PDF_DIR = await resolvePdfDir();
  const skipExisting = process.argv.includes("--skip-existing");
  const ocrEnabled = !process.argv.includes("--no-ocr");
  const onlyArg = process.argv.find((a) => a.startsWith("--only="));
  const onlySet = onlyArg ? new Set(onlyArg.slice(7).split(",")) : null;

  const pdfs = (await fs.readdir(PDF_DIR))
    .filter((f) => f.toLowerCase().endsWith(".pdf"))
    .sort();

  const concurrency = Math.min(4, Math.max(2, Math.floor(os.cpus().length / 2)));
  const manifest = [];
  let scheduler = null;

  try {
    for (const file of pdfs) {
      const paperId = file.replace(/\.pdf$/i, "");
      if (onlySet && !onlySet.has(paperId)) continue;

      const pdfPath = path.join(PDF_DIR, file);
      const outPath = path.join(OUT_DIR, `${paperId}.txt`);
      const pages = await getPdfPages(pdfPath);

      if (skipExisting) {
        try {
          const stat = await fs.stat(outPath);
          if (stat.size > 15000 || (pages > 0 && stat.size / pages > 350)) {
            console.log(`[SKIP] ${paperId}.txt already extracted (${stat.size} bytes)`);
            manifest.push({ paperId, file, pages, method: "cached", chars: stat.size });
            continue;
          }
        } catch {
          // continue
        }
      }

      const nativeText = await extractTextNative(pdfPath);
      const cleanedLen = nativeText.replace(/\s+/g, "").length;
      const charsPerPage = pages > 0 ? cleanedLen / pages : 0;

      let finalText = nativeText;
      let method = "pdftotext";

      if (charsPerPage < 250) {
        if (ocrEnabled) {
          if (!scheduler) {
            console.log(`[OCR] Initializing ${concurrency}-worker Tesseract OCR pool (240 DPI + PIL preprocessing)...`);
            scheduler = await createOcrPool(concurrency);
          }
          console.log(`[OCR] ${paperId} (${pages} pages, ${Math.round(charsPerPage)} chars/page native)...`);
          finalText = await ocrPdf(scheduler, pdfPath, paperId, nativeText);
          method = charsPerPage > 20 ? "hybrid-ocr+pdftotext" : "tesseract-ocr";
        } else {
          console.log(`[WARN] ${paperId} needs OCR (${pages} pages)`);
          method = "native-partial";
        }
      } else {
        console.log(`[TXT] ${paperId} (${pages} pages, ${nativeText.length} chars)`);
      }

      await fs.writeFile(outPath, finalText, "utf-8");
      manifest.push({
        paperId,
        file,
        pages,
        method,
        chars: finalText.length,
      });
    }
  } finally {
    if (scheduler) await scheduler.terminate();
  }

  // Merge manifest if --only was used
  const manifestPath = path.join(OUT_DIR, "_manifest.json");
  if (onlySet) {
    let prev = [];
    try {
      prev = JSON.parse(await fs.readFile(manifestPath, "utf-8"));
    } catch {
      prev = [];
    }
    const map = new Map(prev.map((m) => [m.paperId, m]));
    for (const m of manifest) map.set(m.paperId, m);
    await fs.writeFile(manifestPath, JSON.stringify([...map.values()].sort((a, b) => a.paperId.localeCompare(b.paperId)), null, 2));
  } else {
    await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 2));
  }

  console.log(`\nDone! Processed ${manifest.length} papers into ${OUT_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
