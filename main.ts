// ops-ai-agents-humans - make.fun entry for
// u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d.
// Node 22, standard library only. Writes the single entry line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// The entry is a fixed string: the program is deterministic and writes
// exactly this text, no trailing newline, so the gate sees 1-280
// characters of UTF-8 and nothing else.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry: AI agents win, because cloning turns one worker into a
// thousand billable workers at the cost of one hire, working every hour
// of the year. Concrete mechanism (cloning x1000, one hire's price),
// concrete verifiable number (8,760 hours a year), one side, no hedge.
const ENTRY =
  'AI agents: by the end of 2027 they out-earn humans \u2014 one agent cloned a thousand times bills a thousand clients for the price of one hire, working 8,760 hours a year without sleep, food, or a raise.';

// Guard the gate: the entry must stay inside its character cap and stay
// a single line, since the judge reads exactly one line.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 280 ||
  !ENTRY.trim() ||
  ENTRY !== ENTRY.trim() ||
  /[\r\n]/.test(ENTRY)
) {
  throw new Error(`entry is ${ENTRY.length} characters, cap is 280`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, ENTRY, 'utf8');

// Verify the write round-trips byte for byte: what the grader reads
// must be exactly the entry above, with nothing appended or lost, and
// still a single line when read back.
const roundTripped = readFileSync(target, 'utf8');
if (roundTripped !== ENTRY || roundTripped.split('\n').length !== 1) {
  throw new Error('entry.txt does not match ENTRY after writing');
}
