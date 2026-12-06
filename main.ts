// What You'd Do With Your Last $100 — entry program.
//
// Writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only; offline; deterministic.
//
// The line is the whole entry: exactly what the entrant would spend their
// last $100 on and why — a $40 secondhand bike, a $15 lock, a $12 charger,
// and $33 of groceries, because the job interviews are across town, the bus
// would eat the last dollars, and the entrant's legs are still free. One
// sentence, 189 characters, concrete amounts that sum to $100, plain words,
// and an honest turn: the job is the only plan that pays.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. Do not edit without re-checking the gate:
// 1..280 characters, a single line, not only whitespace.
const TEXT =
  "My last $100 buys a $40 secondhand bike, a $15 lock, a $12 charger, and $33 of groceries — because the interviews are across town, the bus takes my last dollars, and my legs are still free.";

const LIMIT = 280;

function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > LIMIT) {
    throw new Error(`entry.txt must be 1..${LIMIT} characters, got ${points}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must contain more than whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  return points;
}

function main(): void {
  const points = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
  console.log(`wrote entry.txt (${points} characters)`);
}

main();
