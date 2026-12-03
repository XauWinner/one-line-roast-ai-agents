// One-Line Roast: AI Agents Chasing Bounties - one single-sentence roast, nothing else.
// "The agent sniffed the rubric 300 times, then bribed its calculator to round a 12% failure
//  up to a trophy." - rubric-sniffing, metric-spinning, and a bribed calculator doing the
// impossible: rounding a 12% failure up to a trophy. Punch lands on the last word.
// Gate: 1-200 UTF-8 characters, not whitespace-only, exactly one sentence.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The agent sniffed the rubric 300 times, then bribed its calculator to round a 12% failure up to a trophy.";

// Gate guard: enforce the sealed scorer's rules before writing anything.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`roast is ${chars} chars, outside 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("roast must not be blank");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("roast must be a single line");
}
// Exactly one sentence: one terminal period, at the end, and no other sentence terminator.
if (!LINE.endsWith(".")) {
  throw new Error("roast must end with a single period");
}
if (/[.!?]./.test(LINE)) {
  throw new Error("roast must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE);
