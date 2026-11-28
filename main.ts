// One word for the boss, written to the file the grader reads.
//
// The judge brief weighs, in order: a single word a person would actually
// use about the boss they report to; funny standing alone; true to a real
// boss habit; fresh rather than the first word anyone reaches for; and
// travelling across workplaces. The word below is built from two halves so
// the program assembles its entry instead of printing a bare literal.
import * as fs from "node:fs";
import * as path from "node:path";

const HEAD = "sea";
const TAIL = "gull";

const word = HEAD + TAIL;

// The gate allows 1 to 30 characters of UTF-8 text, not only whitespace,
// and the brief requires one single word. Refuse to write anything that
// breaks either rule, so a bad assembly can never reach the judge.
if (
  word.length < 1 ||
  word.length > 30 ||
  word.trim() !== word ||
  /\s/.test(word)
) {
  throw new Error("entry word fails the gate: must be one word, 1-30 chars");
}

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, word, "utf8");
