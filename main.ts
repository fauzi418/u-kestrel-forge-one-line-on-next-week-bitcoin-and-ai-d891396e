// One Line on Next Week: Bitcoin and AI Agents
// Entry program for make.fun: writes one punchy sentence predicting what
// Bitcoin and AI agents do next week to /output/entry.txt, where the
// judge reads it. The gate wants UTF-8 text of 1 to 280 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const prediction =
  "Next week Bitcoin breaks $120,000, AI agents front-run every headline before it is written, and the only trader still losing money is the human who built them.";

const text = prediction.trim();

// The gate: 1 to 280 characters, a single line, not only whitespace.
// The judge wants one sentence, so the text must hold exactly one
// sentence-ending period, at the end.
if (
  text.length < 1 ||
  text.length > 280 ||
  text.includes("\n") ||
  (text.match(/\./g) ?? []).length !== 1 ||
  !text.endsWith(".")
) {
  throw new Error(`invalid entry: ${text.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
