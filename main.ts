// Smart Fridge at 2 AM — one group-chat sentence, written to /output/entry.txt.
// The judge weighs premise first (2 AM, fourth opening), then a punchline
// that lands in the final words, then relatable late-night specificity.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after review: fridge speaks in first person to the group chat,
// and the pillow comparison keeps the punchline in the final words.
const line =
  "Fourth time opening me at 2 AM, and the leftover cheese has seen you more tonight than your pillow has.";

// Gate: UTF-8 text, 1 to 180 characters, not only white space.
if (line.trim().length === 0 || [...line].length > 180) {
  throw new Error(`entry line out of bounds: ${[...line].length} chars`);
}
// Exactly one sentence: a single terminal period and no other sentence breaks.
const breaks = line.match(/[.!?]/g) ?? [];
if (breaks.length !== 1 || !line.endsWith(".")) {
  throw new Error("entry line must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", { encoding: "utf8", mode: 0o644 });
console.log(line);
