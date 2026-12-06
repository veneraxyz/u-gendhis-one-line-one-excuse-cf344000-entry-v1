import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "We are delaying the game because our QA team unionised inside the game itself and is now on strike in a tavern we cannot patch, and their first demand is that we delay the game.";

const length = [...SENTENCE].length;
if (length < 1 || length > 200) {
  throw new Error(`Sentence must be 1-200 characters, got ${length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
console.log(`Wrote entry.txt: ${length} characters`);
