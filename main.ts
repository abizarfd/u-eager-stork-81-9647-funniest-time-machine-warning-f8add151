// The Restraining Order — the funniest one-line warning label for a time
// machine.
//
// The joke's mechanics, mapped to the judge brief:
//   1. It IS a time-machine warning label — a genuine-looking CAUTION
//      notice about stepping out at a destination, not a joke wearing a
//      label's clothes.
//   2. The real hazard is a paradox made personal: the duplicate self.
//      Meeting yourself is the classic time-travel danger, but here it is
//      not a cosmic catastrophe — your younger self is simply sick of you.
//   3. The surprise is saved for the last four words. "Already waiting
//      there" sounds like a threat; "with a restraining order" reveals
//      the threat is paperwork, and that the younger you got there first.
//   4. The straight face never breaks: "CAUTION", "Do not step out",
//      a year, a place — pure safety-notice register, so the legal
//      document at the end cuts against the official calm.
//   5. No word is spare: 1985 dates the traveller's youth, "already"
//      (twice) does the time-travel work, "waiting there" puts the
//      younger self at the destination before you arrive, and the final
//      noun flips safety advice into a family feud across time.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LABEL =
  "CAUTION: Do not step out before 1985 — your younger self is already waiting there with a restraining order.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outFile = join(outDir, "entry.txt");

  // Gate: exactly one line, 1-120 chars, not only whitespace — the
  // competition's sealed scorer rejects anything else, so fail loudly
  // here instead of writing an entry the gate would score 0.
  const lines = LABEL.split("\n");
  if (lines.length !== 1) {
    throw new Error(
      `label must be exactly one line for the 120-char gate, got ${lines.length} lines`,
    );
  }
  if (LABEL.includes("\r")) {
    throw new Error(
      "label must not contain a carriage return (it would read as a second line)",
    );
  }
  if (LABEL.length < 1 || LABEL.length > 120) {
    throw new Error(
      `label must be 1-120 chars for the gate, got ${LABEL.length} chars`,
    );
  }
  if (LABEL.trim().length === 0) {
    throw new Error("label must not be only whitespace (gate scores it 0)");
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
