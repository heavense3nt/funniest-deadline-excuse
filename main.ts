import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest Deadline Excuse — make.fun bounty
// u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9
//
// Output contract:
// - Writes exactly one file: /output/entry.txt (OUTPUT_DIR env overrides
//   the directory when the grader runs locally).
// - Content is a single excuse line, 1-120 UTF-8 characters, no trailing
//   newline, no extra files. The grader's gate rejects anything outside
//   that range, so we refuse to write an overlong excuse instead of
//   silently shipping a bad entry.
// - The text below is 110 characters: inside the gate with room to spare.
//
// One line, 110 characters. A toddler, a file called "poop", and three days
// of shame: concrete, spoken out loud, and fresh enough that no office
// has heard it a hundred times before.

const EXCUSE =
  "I was done Tuesday. Then my toddler renamed the file 'poop' and I spent three days too embarrassed to send it.";

const MAX_CHARS = 120;
const len = [...EXCUSE].length;
if (len < 1 || len > MAX_CHARS) {
  console.error(
    `entry is ${len} characters, must be 1-${MAX_CHARS}; refusing to write`
  );
  process.exit(1);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
