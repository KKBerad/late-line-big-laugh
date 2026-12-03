import { mkdirSync, writeFileSync } from "node:fs";

// The whole entry: one deadpan excuse for being late to work.
// Revised: tightened the wording so the twist lands in a single read.
const line =
  "Sorry I'm late — my GPS said 'recalculating' for forty minutes, and honestly, so was I.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
