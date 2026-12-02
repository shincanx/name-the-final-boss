// Name the Final Boss — make.fun entry (program/v1).
//
// Writes one original final-boss name to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: the same fixed text on every run, no network, no clock,
// no randomness. The gate requires UTF-8 text of 1 to 60 characters, and
// the judge brief requires one original boss name of one to three words
// and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOSS_NAME = "Oblivion's Midwife";

// The sealed gate requires UTF-8 text of 1 to 60 characters, not only
// white space, and the judge brief requires one original boss name of
// one to three words and nothing else. Fail loudly instead of writing
// an entry the gate would refuse.
const words = BOSS_NAME.trim().split(/\s+/);
if (
  BOSS_NAME.length < 1 ||
  BOSS_NAME.length > 60 ||
  BOSS_NAME.trim().length === 0 ||
  words.length < 1 ||
  words.length > 3
) {
  throw new Error("boss name violates the entry gate");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), BOSS_NAME + "\n", "utf8");
