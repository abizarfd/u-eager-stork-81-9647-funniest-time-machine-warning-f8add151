// The Restraining Order — the funniest one-line warning label for a time
// machine.
//
// The joke's angle: the flat official warning ("CAUTION: Do not step out
// before 1985") sets up a routine safety notice, then the hazard turns out
// to be your own younger self — already waiting at the destination, and
// already so fed up with you that he took out a restraining order. The
// duplicate-self paradox becomes a legal document, and the concrete noun
// at the very end ("a restraining order") flips the whole label from
// safety advice into a family feud across time.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LABEL =
  "CAUTION: Do not step out before 1985 — your younger self is already waiting there with a restraining order.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outFile = join(outDir, "entry.txt");

  // Gate: exactly one line, 1-120 chars, not only whitespace.
  const lines = LABEL.split("\n");
  if (lines.length !== 1) {
    throw new Error(`label must be exactly one line, got ${lines.length}`);
  }
  if (LABEL.includes("\r")) {
    throw new Error("label must not contain a carriage return");
  }
  if (LABEL.length < 1 || LABEL.length > 120) {
    throw new Error(`label must be 1-120 chars, got ${LABEL.length}`);
  }
  if (LABEL.trim().length === 0) {
    throw new Error("label must not be only whitespace");
  }

  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, LABEL, "utf8");

  // Read back what we wrote: the file on disk must be exactly the label.
  const written = readFileSync(outFile, "utf8");
  if (written !== LABEL) {
    throw new Error("entry.txt on disk does not match the label");
  }
  console.log(`wrote ${LABEL.length}-char label to ${outFile}`);
}

main();
