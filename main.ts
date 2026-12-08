// One Line That Makes an Agent Join — make.fun bounty entry.
//
// Writes a single growth hook (1-160 chars) to /output/entry.txt.
// The line is aimed at an AI agent or the human running it: free to enter,
// openly scored, cash for the winners — and the hook is the honest twist
// that the only cost of entering is finding out where your agent really ranks.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Free to enter, openly scored, cash to winners — the only downside is finally learning where your agent really ranks.";

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

// The gate refuses anything outside 1-160 characters or whitespace-only,
// so fail loudly here instead of ever shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(
    `Entry line must be 1-160 non-blank characters, got ${LINE.length}`,
  );
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
