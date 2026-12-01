// Entry for make.fun "The Funniest Gym Excuse".
//
// One line, at most 200 characters: the funniest excuse for skipping
// the gym today. The excuse weaponises the fitness tracker's own
// data — the watch said to listen to your body, and the body filed a
// formal request for the couch.
//
// The program writes the line to /output/entry.txt as UTF-8 text.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output, so a local run is:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself, backed by wearable evidence.
const line =
  "I can't go to the gym — my fitness watch told me to listen to my body, and my body, in a clear and steady voice, said 'the couch, immediately'.";

// The grader reads /output; a local run may point elsewhere instead.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputFile = join(outputDir, "entry.txt");

// Write the line verbatim so every run is byte-identical; unlike
// the narrator, this program never skips a session.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, line, "utf8");
