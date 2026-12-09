// Entry point for "Your Cat's One-Line Review of Your Life Choices".
// A tiny Node program (standard library only) that places a single
// feline verdict into entry.txt inside the output folder.
// Local run:  MAKEFUN_OUTPUT_DIR=out node main.ts
// Grader run: no variable set, so it defaults to /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The verdict, told from the sofa: my human hustles for a promotion,
// covers rent for the flat I actually rule, and scrolls hoping strangers
// will adore him, while I am adored at home for doing almost nothing at all.
const REVIEW =
  "He chases promotions, pays rent for my sunny window, and begs strangers online for love — I nap sixteen hours, own the sofa, and get fed for existing; who chose poorly here?";

const charCount = [...REVIEW].length;
if (charCount < 1 || charCount > 199 || REVIEW.includes("\n") || /https?:\/\//.test(REVIEW)) {
  throw new Error("review does not fit the one-line limit: " + charCount);
}

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), REVIEW, "utf8");
console.log("entry.txt written, " + charCount + " characters");
