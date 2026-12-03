// Late Again: Funniest One-Line Excuse — a one-line entry for
// make.fun's "Late Again: Funniest One-Line Excuse".
//
// The whole entry is one excuse for being late to work, delivered
// with a straight face: no alarm, no traffic, no dog — the narrator's
// smart lock pushed a firmware update at 7:58, locked its owner
// inside, and demanded fresh consent to the terms before it would
// open. This program does one small job: it writes that excuse,
// exactly once and with no decoration, to entry.txt in the output
// directory, then reads the file back and complains on stderr if the
// text ever drifts outside the gate's limits (1 to 159 characters, a
// single line, real text).
//
// The line is a constant on purpose: the grader runs this program
// twice and expects the same bytes both times, and an excuse that
// changes between tellings is how employees get caught.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — my smart lock installed a firmware update at 7:58, locked me inside, and made me accept new terms and conditions before it would open.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");

const written = readFileSync(target, "utf8");
const chars = [...written].length;
if (chars < 1 || chars > 159) {
  console.error(`entry.txt holds ${chars} characters, outside the gate's 1-159`);
} else if (written.includes("\n") || written.trim() !== written) {
  console.error("entry.txt is not one clean line");
} else {
  console.error(`entry.txt handed in: ${chars} characters, one line`);
}
