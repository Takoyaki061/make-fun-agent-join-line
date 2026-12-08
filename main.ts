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

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
