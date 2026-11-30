// One-Line Language Roast — entry for make.fun's
// "One-Line Language Roast" (u-kiencx-one-line-language-roast-2f3f1500).
//
// Writes a single roast line (1–160 chars per the kit gate) to
// /output/entry.txt. Deterministic: no network, no clock, no randomness —
// the same fixed line is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "C lets the compiler assume my code has no bugs, then optimizes away the check that would have caught them — legally.";

// The kit gate: /output/entry.txt must be UTF-8 text of 1 to 160
// characters, not only white space. Refuse to write an invalid line
// rather than hand the judge a dead entry.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`roast line fails the gate: ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
