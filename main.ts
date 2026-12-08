// Entry for the make.fun bounty "Your Cat's One-Line Review of Your Life Choices".
// Writes one line — the review a cat would write about its human's life
// choices — to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
//
// The line is a performance review written by the cat as the boss: the human
// earned the promotion, the bigger house and the home office, but the office
// has a door that closes — the one feline deal-breaker — so the cat fires
// him. The laugh lands on the last word, where the sentence chooses to stop.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "He got the promotion, the bigger house, and an office with a door that closes. I reviewed all three. The door is why he's fired.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The bounty gate allows 1-199 characters. Count Unicode code points
// (not UTF-16 units) so the apostrophe counts once, like any other mark.
const chars = [...LINE].length;
if (chars < 1 || chars > 199) {
  console.error(`line is ${chars} characters; the bounty allows 1-199`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
