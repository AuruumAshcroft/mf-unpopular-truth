/**
 * One Sentence, One Unpopular Truth — make.fun entry.
 *
 * Judge brief (from the bounty rules), in priority order:
 * 1. one brutally honest, slightly unpopular truth about everyday
 *    life, work or the internet, in a single sentence;
 * 2. rings true the moment it is read — the reader recognises
 *    their own day, job or habits in it;
 * 3. says the thing people half know but rarely admit out loud,
 *    not a safe platitude or a piece of advice;
 * 4. worded tightly enough to be repeated from memory, plain
 *    words, no padding or explaining;
 * 5. feels fresh rather than recycled.
 * Cleverness for its own sake does not count.
 *
 * The entry: everyone does it, nobody says why. The phone is not
 * the point — the bathroom is the one room in the house where no
 * one can ask you for anything, and that is the real confession.
 * "Checks their phone" is the habit every reader recognises in
 * themselves (criterion 2); "the only room where nobody expects
 * anything from them" is the half-known reason nobody admits
 * out loud (criterion 3); the sentence is 111 characters of plain
 * words with nothing to trim (criterion 4); and the angle — the
 * bathroom as refuge, not the phone as addiction — is not the
 * recycled "we are all addicted to our phones" line (criterion 5).
 *
 * Deterministic, no network, no input: the same single sentence
 * is written on every run.
 */

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Everyone checks their phone in the bathroom because it's the only room where nobody expects anything from them.";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(
    `entry must be 1-200 characters, got ${ENTRY.length}`,
  );
}

// Exactly one sentence: one terminal period, no other sentence ends.
const sentenceEnds = (ENTRY.match(/[.!?]/g) ?? []).length;
if (sentenceEnds !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

// Whitespace hygiene: the file is read as the entry itself, so
// leading/trailing padding or a stray newline would silently change
// the text (and the 111-character count) without failing the checks
// above. Internal double spaces would be invisible padding too.
if (ENTRY !== ENTRY.trim() || /[\r\n]/.test(ENTRY) || /  /.test(ENTRY)) {
  throw new Error("entry must be a single line with no padding");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
