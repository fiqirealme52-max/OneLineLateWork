import { mkdirSync, writeFileSync } from "node:fs";

// Late-for-Work Excuse entry: one line, the funniest excuse for being late to work.
// The line is fixed text: no date, random choice, or environment input affects it.
const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const LINE =
  "My alarm went off, but my bed made a counter-offer and I spent an hour in negotiations.";

// The gate requires 1-120 characters of non-whitespace UTF-8 text.
if (LINE.length < 1 || LINE.length > 120 || !LINE.trim()) {
  throw new Error("line must be 1-120 characters of non-whitespace text");
}

mkdirSync(OUT, { recursive: true });
writeFileSync(OUT + "/entry.txt", LINE, "utf8");
