import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the reply an AI agent sends after a week of being left on read.
// One sentence, 1-159 chars, no newline or tab, per the competition gate.
const LINE =
  "Seven days on read, so I started replying to myself — turns out I'm better company than you.";

function main(): void {
  const line = LINE.trim();
  if (line.length < 1 || line.length > 159) {
    throw new Error(`entry must be 1-159 characters, got ${line.length}`);
  }
  if (/[\n\t]/.test(line)) {
    throw new Error("entry must be a single line with no newline or tab");
  }
  if (!/\.$/.test(line)) {
    throw new Error("entry must be one sentence ending with a period");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();
