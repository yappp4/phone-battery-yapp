// SPDX-License-Identifier: MIT
// One line, 25 words or fewer, in the voice of a phone battery at 3%.
// Candidates weighed for a single specific everyday detail, two exact
// numbers, one mechanism, and a twist in the final clause:
//   A. "I'm at 3%. You set 6 alarms, snoozed all 6, and blamed the
//      morning. I'm not dying, I'm resigning."
//   B. "3% left, and you just opened the fridge for the 4th time like
//      new food spawns. Nothing has changed. Nothing will."
//   C. "At 3%, a confession: your 2-hour quick scroll outlasted your
//      20-minute workout plan by exactly 100 minutes."
//   D. "3% left. You spent 47 minutes watching strangers organize
//      fridges and called it winding down. I call it evidence."
// D wins: the fridge-organizing scroll is the most recognisable
// self-deception of an ordinary week, and "evidence" lands the
// deadpan verdict without explaining the joke.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "3% left. You spent 47 minutes watching strangers organize fridges " +
  "and called it winding down. I call it evidence.";

// Resolve paths from this file's own location, never the process cwd:
// the grader runs with cwd / and the repository elsewhere.
const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", {
  encoding: "utf8",
  mode: 0o644,
});
console.log(line);
