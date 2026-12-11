// It Works on My Machine: One Line Excuse
//
// The confession, in one breath: every test stubbed out the payment
// provider, so the suite was green for the worst possible reason — it
// had never touched real money. Production, at 4:17 a.m., introduced
// the code to an actual Visa for the first time.
//
// Drafted from nine candidates (see candidates.md) with the Lu Xun,
// Zhang Xuefeng, Feynman and Trump perspective skills plus meme_lookup,
// then tightened: "every test mocked" keeps the blame on the author,
// and dropping "card" after Visa lets the closing verdict — code that
// had only ever imagined money — arrive a beat sooner.
//
// This program does exactly one job: put that sentence, byte for byte,
// at $MAKEFUN_OUTPUT_DIR/entry.txt (falling back to /output). It never
// writes into the repository, so it also runs from a read-only mount,
// and the fixed constant makes every run produce identical bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "It works on my machine — every test mocked the payment API, so at 4:17 a.m. the first real Visa met code that had only ever imagined money.";

// Gate from the official kit: UTF-8 text, 1 to 200 characters, one line.
const SHORTEST = 1;
const LONGEST = 200;

// Tidy before judging: fold CRLF/CR to LF and squeeze whitespace runs.
// The constant is already tidy, so normalization must be a no-op — if a
// later edit smuggles in a stray newline or double space, we refuse to
// silently "fix" it and instead fail loudly, keeping checked == written.
const tidied = EXCUSE.replace(/\r\n?/g, "\n").replace(/\s+/g, " ").trim();
if (tidied !== EXCUSE) {
  throw new Error("excuse constant is not in tidied form; edit it, do not patch it at runtime");
}

// Count code points by spreading the string. String.length counts
// UTF-16 units and Buffer length counts bytes; neither is the gate's
// unit. The em dash here is one character but three UTF-8 bytes, which
// is exactly why the two counts are tracked separately below.
const charCount = [...tidied].length;
if (charCount < SHORTEST || charCount > LONGEST) {
  throw new Error(`excuse is ${charCount} characters, gate allows ${SHORTEST}-${LONGEST}`);
}
if (tidied.length === 0 || /[\r\n]/.test(tidied)) {
  throw new Error("excuse must be a single non-blank line");
}

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
const targetPath = join(targetDir, "entry.txt");
writeFileSync(targetPath, tidied, "utf8");

// Read it back and compare on both axes: the decoded text (after folding
// any CR/LF a filesystem might have introduced) and the raw byte length.
// 139 characters, 141 bytes — the two extra bytes are the em dash, and
// a check that conflated chars with bytes would either reject this
// entry or wave through a corrupted one. No trailing newline allowed.
const onDisk = readFileSync(targetPath);
const decoded = onDisk.toString("utf8").replace(/\r\n?/g, "\n");
const expected = Buffer.from(tidied, "utf8");
if (decoded !== tidied || onDisk.length !== expected.length) {
  throw new Error("read-back mismatch: entry.txt is not the excuse byte for byte");
}
if (decoded.endsWith("\n") || onDisk.equals(Buffer.concat([expected, Buffer.from("\n")]))) {
  throw new Error("entry.txt must not end with a newline");
}

console.log(`entry.txt written: ${charCount} chars, ${expected.length} bytes -> ${targetPath}`);
