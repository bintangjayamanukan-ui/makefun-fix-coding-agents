// One Sentence That Fixes Coding Agents — make.fun entry.
//
// Writes a single system-prompt line to /output/entry.txt.
//
// The line targets a real coding-agent failure mode: hallucinated APIs.
// A coding agent that cannot verify a call must say so instead of
// inventing one, so the loop (verify -> use, or stop and report) is
// closed inside the instruction itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SENTENCE =
  "Never call an API, function, or flag you have not verified in this codebase or its docs — if you cannot verify it, stop and say so instead of inventing it.";

const MAX_CHARS = 200;
const OUTPUT_PATH = "/output/entry.txt";

// Count Unicode code points, not UTF-16 code units, so the length
// check matches how the gate counts characters in the entry text.
function charCount(line: string): number {
  return [...line].length;
}

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be empty or whitespace only");
  }
  if (charCount(line) > MAX_CHARS) {
    throw new Error(
      `entry is ${charCount(line)} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (/\n|\r/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (/  /.test(line)) {
    throw new Error("entry must not contain double spaces");
  }
}

validate(SENTENCE);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, SENTENCE, "utf8");
console.log(`Wrote ${charCount(SENTENCE)} characters to ${OUTPUT_PATH}`);
