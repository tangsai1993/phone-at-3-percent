// Last words from a phone at 3%.
//
// The battery is almost gone, so the phone spends its final line saying
// the thing it has wanted to say about those open tabs all along. The
// code mirrors that economy: one constant, one write, one print.
// Pure Node only — nothing here needs an extra interpreter.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LAST_WORDS =
  "At 3% I finally get to say it: your 47 open tabs were never research, they were a cry for help — goodbye.";

const outputDir = (): string => {
  const candidate = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return candidate ? candidate : ".";
};

const run = (): void => {
  // 140 characters is the contest ceiling — a dying phone keeps it
  // short, and this guard keeps future edits honest.
  if (LAST_WORDS.length > 140) {
    throw new Error(`entry line is ${LAST_WORDS.length} chars, over the 140 limit`);
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LAST_WORDS + "\n", "utf8");
  process.stdout.write(LAST_WORDS + "\n");
};

run();
