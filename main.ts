// Your Alarm Clock Writes Your Excuse Note — make.fun entry,
// written to entry.txt.
//
// The comedy is in the voice: the alarm clock is the one diligent
// employee in the house, and it writes like it. A formal "Dear boss"
// opening, a timestamped record of every ring as evidence, and a
// closing plea that quietly throws its human under the bus. The
// snooze negotiations being compared to a hostage release is the
// clock's exhausted editorialising — it has watched this happen
// every morning and it is done covering for anyone.
//
// The note is validated before it is written: one sentence, one
// line, within the character cap, addressed to the boss, and
// carrying the three ring times that prove the clock did its job.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Nine minutes apart is the standard snooze interval, so the three
// times read as a real log: 6:30 set, 6:39 first betrayal, 6:48
// the human finally losing the negotiation. "I did my job three
// times" is the clock signing its own performance review.
const LINE =
  "Dear boss, I rang at 6:30, 6:39, and 6:48, but my human " +
  "negotiated each snooze like a hostage release, so please " +
  "excuse the delay — I did my job three times.";

const MAX_CHARS = 200;

// Named checks, one per requirement, so a rejection explains itself.
const RULES: ReadonlyArray<{ ok: (text: string) => boolean; why: string }> = [
  { ok: (t) => t.length > 0, why: "the note is empty" },
  { ok: (t) => t.length <= MAX_CHARS, why: `over ${MAX_CHARS} characters` },
  { ok: (t) => !/[\r\n]/.test(t), why: "must be one line" },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
  {
    ok: (t) =>
      t.split(/[.!?]+/).filter((part) => part.trim().length > 0).length === 1,
    why: "exactly one sentence",
  },
  {
    ok: (t) => t.startsWith("Dear boss"),
    why: "an excuse note is addressed to someone",
  },
  {
    ok: (t) => (t.match(/\d{1,2}:\d{2}/g) ?? []).length === 3,
    why: "the clock submits three ring times as evidence",
  },
  {
    ok: (t) => t.toLowerCase().includes("snooze"),
    why: "the snooze button is the real culprit",
  },
  {
    ok: (t) => t.toLowerCase().includes("excuse"),
    why: "it must actually ask to be excused",
  },
  {
    ok: (t) => t.toLowerCase().includes("i did my job"),
    why: "the clock defends its own record",
  },
  {
    ok: (t) => t.toLowerCase().includes("hostage release"),
    why: "the snooze negotiations need their simile",
  },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`alarm-excuse-note entry rejected: ${broken.join("; ")}`);
  }
}

checkBrief(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`alarm-excuse-note: wrote entry.txt (${LINE.length} chars)`);
console.log(LINE);
