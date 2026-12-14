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
const PDF_DIR = path.join(ROOT, "Gate_Papers_Download");
const OUT_DIR = path.join(ROOT, "data", "extracted_papers");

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

async function createOcrPool(concurrency = 2) {
  const { createScheduler, createWorker } = await import("tesseract.js");
  const scheduler = createScheduler();
  for (let i = 0; i < concurrency; i++) {
    const w = await createWorker("eng");
    scheduler.addWorker(w);
  }
  return scheduler;
}

async function ocrPdf(scheduler, pdfPath, paperId, existingText) {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), `gate-ocr-${paperId}-`));
  try {
    await execFileAsync("pdftoppm", ["-png", "-r", "130", pdfPath, path.join(tmpDir, "page")], {
      maxBuffer: 20 * 1024 * 1024,
    });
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
        return `--- PAGE ${idx + 1} ---\n${data.text}`;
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
  const skipExisting = process.argv.includes("--skip-existing");
  const ocrEnabled = !process.argv.includes("--no-ocr");
  const onlyArg = process.argv.find((a) => a.startsWith("--only="));
  const onlySet = onlyArg ? new Set(onlyArg.slice(7).split(",")) : null;

  const pdfs = (await fs.readdir(PDF_DIR))
    .filter((f) => f.toLowerCase().endsWith(".pdf"))
    .sort();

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
            console.log("[OCR] Initializing 2-worker Tesseract OCR pool...");
            scheduler = await createOcrPool(2);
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
