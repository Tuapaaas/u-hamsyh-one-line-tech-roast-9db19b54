// One-Line Tech Roast — make.fun entry
// Writes a single roast line to /output/entry.txt (gate: 1-160 chars, UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My smartwatch congratulated me for standing up, then logged the other 23 hours I spent sitting as 'resting'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate check: 1-160 code points (not bytes), not only whitespace, no trailing newline.
const points = [...LINE].length;
if (points < 1 || points > 160) {
  throw new Error(`entry is ${points} code points, gate needs 1-160`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${points} chars)`);
