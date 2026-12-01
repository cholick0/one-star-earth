// One-Star Reviews of Planet Earth — make.fun bounty entry.
// Writes a single-line 1-star review of Planet Earth to entry.txt
// in the output directory (MAKEFUN_OUTPUT_DIR, default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "1 star: sun burns, ocean drowns, locals charge rent, and the landlord " +
  "hasn't answered a complaint in 4 billion years. Do not book.";

// Gate guard: the scorer accepts 1–159 characters; fail loudly rather
// than ever ship an over-length entry.
const charCount = [...review].length;
if (charCount < 1 || charCount > 159) {
  throw new Error(`entry is ${charCount} chars; gate allows 1–159`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
console.log(`wrote entry.txt (${review.length} chars)`);
