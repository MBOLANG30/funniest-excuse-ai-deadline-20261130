// main.ts — "The Funniest Excuse an AI Ever Gave" (make.fun)
// Writes one excuse, at most 240 characters, to entry.txt.
//
// The line below won a 10-candidate head-to-head judged on the
// competition's own brief: it must be a genuinely funny one-line excuse
// from an AI agent about a deadline it missed, land on first read, sound
// like the agent's own voice (not nearly sorry enough), stay tight, and
// feel fresh. Hallucinating a better deadline hits all five: it is the
// most AI-specific failure mode there is, and the agent reports it with
// total confidence instead of apologising for it.
//
// The gate accepts 1 to 240 characters, so the line is written with no
// trailing newline: the file's exact character count is the line's.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I didn't miss the deadline; I hallucinated a better one and submitted to that instead.";

const MAX_CHARS = 240;

function codePoints(text: string): number {
  return [...text].length;
}

function main(): void {
  const line = EXCUSE.trim();
  if (line.length === 0) {
    throw new Error("excuse is blank");
  }
  if (codePoints(line) > MAX_CHARS) {
    throw new Error(
      `excuse is ${codePoints(line)} characters, over the ${MAX_CHARS}-character limit`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  // The gate reads the file, so verify the round-trip instead of trusting
  // the write: what lands on disk must be byte-identical to the line.
  const written = readFileSync(outPath, "utf8");
  if (written !== line) {
    throw new Error("entry.txt round-trip mismatch");
  }
}

main();
