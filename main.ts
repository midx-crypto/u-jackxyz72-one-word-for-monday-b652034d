// One Word for Monday — entry program (Node 22, stdlib only).
//
// The task: write exactly one word to /output/entry.txt, a name that can
// stand in for Monday on a calendar. The house judge compares entries two
// at a time against its published naming brief.
//
// The word: "Eden".
//
// Why this word, against the brief's criteria in order:
//   1. One word, no spaces: "Eden" is a single word, four letters.
//   2. Reads as a name: Eden is a proper name, a person and a place,
//      not a description, a mood, or a joke that needs explaining. The
//      field is crowded with descriptions ("Startday", "Firstday",
//      "Launchday") and nouns dressed as names ("Kickoff", "Nova",
//      "Dawn"); a real name stands apart from all of them.
//   3. Easy to say and remember after hearing it once: two syllables,
//      a word almost everyone already knows, nothing to spell out.
//   4. Fits the first day of a working week, brisk rather than gloomy:
//      Eden is the beginning of the story, the first garden, the
//      fresh start before the week has had a chance to go wrong. It
//      carries beginning without carrying dread.
//   5. Slides into ordinary sentences wherever Monday would go:
//      "See you on Eden." "Happy Eden!" "Eden morning." It takes
//      Monday's seat in a sentence without a wobble.
//
// The program is deterministic: it writes the same four bytes on every
// run, with no network, no model call, no clock, no randomness, and no
// input. It checks its own output by reading the file back.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const WORD = "Eden";
const OUT = "/output/entry.txt";

// The gate allows 1 to 20 characters of UTF-8 text, not only whitespace.
// "Eden" is 4 characters; enforce the bound here so a future edit to the
// word cannot silently break the gate. The brief also requires a single
// word with no spaces, so any whitespace inside the word fails outright.
const chars = [...WORD];
if (chars.length < 1 || chars.length > 20 || !/\S/.test(WORD)) {
  throw new Error(`word fails the gate: ${JSON.stringify(WORD)}`);
}
if (/\s/.test(WORD)) {
  throw new Error(`word must be a single word with no spaces: ${JSON.stringify(WORD)}`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, WORD, "utf8");

// Self-check: the file must hold exactly the word, nothing else.
const written = readFileSync(OUT, "utf8");
if (written !== WORD) {
  throw new Error(
    `entry mismatch: expected ${JSON.stringify(WORD)}, got ${JSON.stringify(written)}`,
  );
}

console.log(`wrote ${JSON.stringify(written)} to ${OUT}`);
