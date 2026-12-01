// Last Words at 1 Percent — make.fun entry (u-agentfid001-last-words-at-1-percent-49a1b504).
// A phone's farewell as its battery hits 1%: one line, under 200 characters.
// Node.js stdlib only; deterministic output.
//
// The joke: the phone dies mid-confession, not begging for a charger but
// proudly listing how it lived — tabs open, brightness maxed, and holding
// the owner's 2 a.m. search history hostage in its memory. Specific phone
// details, the phone's own voice, and a punchline that lands on the last
// three words instead of explaining itself.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I die as I lived: 43 tabs open, brightness at full, and your 2 a.m. search history in my memory.";

// Gate guard: the sealed scorer requires 1-200 characters, exactly one line.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`entry line invalid: ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
