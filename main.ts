// Restart Required to Update: The Honest One-Line Popup
// Writes the popup line to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Restart required to finish updates. Your 40 unsaved tabs have been notified and are writing their wills. [Restart now] [Remind me in 10 minutes, forever]";

// Gate self-check: the scorer accepts only UTF-8 text of 1 to 199
// characters, not only white space. Refuse to emit anything else.
const chars = [...line].length;
if (chars < 1 || chars > 199 || line.trim().length === 0 || line.includes("\n")) {
  throw new Error(`entry line fails the gate: ${chars} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
