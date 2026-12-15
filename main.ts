// Its Own Little Plaque — a status line for a quick fix that grew.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: the fix is proudly announced as done, then the bug turns
// out to have been promoted rather than removed — plaque and all.
const line =
  "Update: the five-minute fix is done — three days and one full rewrite later. The bug survived, but it now has neighbors, documentation, and its own little plaque.";

if (line.length < 1 || line.length > 280) {
  throw new Error(`entry line must be 1-280 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
