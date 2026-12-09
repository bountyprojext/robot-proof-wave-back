// One sentence, offered as evidence of an embarrassingly human morning.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const confession =
  "Tuesday 08:14, I overenthusiastically reciprocated a stranger waving behind me, maintained stare four interminable seconds, extravagantly scratched my neck, stretched dramatically, permanently boycott that coffeehouse.";

const destination = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

// Bounty gate: a single line of 1-250 characters, at most 25 words.
const characterCount = [...confession].length;
const wordCount = confession.trim().split(/\s+/).length;

if (confession.includes("\n")) {
  throw new Error("Entry must stay on one line.");
}
if (characterCount < 1 || characterCount > 250) {
  throw new Error(`Entry is ${characterCount} characters; gate is 1-250.`);
}
if (wordCount > 25) {
  throw new Error(`Entry is ${wordCount} words; gate is at most 25.`);
}

mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, confession + "\n", "utf8");
console.log(confession);
console.log(`characters: ${characterCount} | words: ${wordCount}`);
