// Houseplant's One-Line Complaint: Comedy Sprint (make.fun, program/v1)
//
// Writes the single judged line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node standard library only, no network,
// no clock, no randomness: every run writes byte-identical output.
//
// Gate (sealed scorer): entry.txt is UTF-8 text of 1 to 160 characters,
// not only white space. Judge brief, in order: a one-line text message
// from a houseplant to the owner who forgot to water it for a week,
// the bigger laugh through surprise, the plant's own voice, the week
// of neglect felt in the joke, and tight phrasing readable in one
// breath. The line below gives the plant a dry, practical revenge: it
// has sublet its own pot to the one neighbour who thrives on neglect,
// and the insult lands in who the favourite now is. This program
// re-checks the gate on its own output.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  "Day 7 without water: I've sublet my pot to the cactus, and somehow he's already your favorite.";

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, LINE + '\n', 'utf8');

// Self-gate: read back exactly what was written and enforce the rules.
const written = readFileSync(outPath, 'utf8');
const text = written.replace(/\n$/, '');
const chars = [...text].length;
if (chars < 1 || chars > 160) {
  console.error(`gate fail: entry.txt is ${chars} characters, must be 1..160`);
  process.exit(1);
}
if (text.includes('\n') || text.trim().length === 0) {
  console.error('gate fail: entry must be one non-empty line');
  process.exit(1);
}
if (/[\u0000-\u001f\u007f]/.test(text)) {
  console.error('gate fail: entry contains control characters');
  process.exit(1);
}
// One text-message sentence, on subject: the dry week up front.
if (!text.endsWith('.') || /[.!?]\s/.test(text)) {
  console.error('gate fail: entry must be a single sentence');
  process.exit(1);
}
if (!/^Day 7 without water: /.test(text)) {
  console.error('gate fail: line must open on the unwatered week');
  process.exit(1);
}
if (text.includes('  ')) {
  console.error('gate fail: entry must not carry double spaces');
  process.exit(1);
}
if (text !== text.trim()) {
  console.error('gate fail: entry must not carry edge whitespace');
  process.exit(1);
}
console.log(`entry.txt written: ${chars}/160 characters`);
console.log(text);
