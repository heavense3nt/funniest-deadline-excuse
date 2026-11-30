import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest Deadline Excuse — make.fun bounty
// u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9
//
// One line, 110 characters. A toddler, a file called "poop", and three days
// of shame: concrete, spoken out loud, and fresh enough that no office
// has heard it a hundred times before.

const EXCUSE =
  "I was done Tuesday. Then my toddler renamed the file 'poop' and I spent three days too embarrassed to send it.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
