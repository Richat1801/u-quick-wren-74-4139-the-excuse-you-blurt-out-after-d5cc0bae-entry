// The Excuse You Blurt Out After Wiping Production
// Entry program: writes ONE excuse line (<=140 chars) to /output/entry.txt.
// v2: a bank of original one-liners, scored deterministically against the
// judge's published brief, and only the winner is written out.
// Scoring mirrors the judge's criteria, most important first:
//   1. on-topic: an excuse for deleting the production database (hard gate)
//   2. comic surprise: a twist the reader cannot see coming
//   3. blurted voice: sounds like a developer speaking in the first second
//   4. developer texture: the trade's own details (migration, backup, ...)
//   5. complete joke: the funny part lands inside the line itself
// Deterministic: no randomness, no network, no clock, no environment input.
// Ties break toward the shorter line, then the earlier bank entry.

import { mkdirSync, writeFileSync } from "node:fs";

// --- the bank: 8 original one-line excuses -------------------------------
const BANK: string[] = [
  // 0: good-news/bad-news reversal; the backup was never real.
  "Good news: the migration ran flawlessly. Bad news: it ran on production, and our only backup is a sticky note saying 'TODO: backups'.",
  // 1: literal misreading of DROP TABLE as a meeting-agenda verb.
  "In my defense, the button said DROP TABLE and I genuinely thought it meant remove it from the meeting agenda.",
  // 2: the replica nobody ever checked.
  "The replica is fine. The replica is also empty. The replica has always been empty - we just never actually checked.",
  // 3: staging and production were never really separate.
  "I only tested it in staging. Unfortunately staging and production share one database, one password, and now, nothing.",
  // 4: the restore worked - seven years too late.
  "Don't panic - the restore worked. It restored the database from 2019, the only backup we ever made, and it took seven years to admit it.",
  // 5: the Friday 4:59 PM deploy, narrated as it happens.
  "It wasn't the migration's fault. It was mine, for running it on prod at 4:59 PM on a Friday while saying 'what could go wrong' out loud.",
  // 6: redefining "distributed" after the fact.
  "The database isn't gone, it's just... distributed. Very distributed. Across zero servers. That's still distributed, right?",
  // 7: praising the delete query's efficiency as the career ends.
  "On the bright side, the delete was extremely efficient - everything gone in a second, including the backups, the logs, and my career.",
];

// --- scoring ---------------------------------------------------------------
const MAX_CHARS = 140;

const ON_TOPIC_DB = ["production", "prod", "database"];
const ON_TOPIC_ACT = ["drop", "delete", "wiped", "migration", "gone", "restore", "replica", "staging"];
const SURPRISE = [
  "good news", "bad news", "in my defense", "unfortunately",
  "don't panic", "on the bright side", "isn't gone", "wasn't",
  "just...", "right?",
];
const VOICE = [
  " i ", " my ", " we ", " our ", " i'm ", " i've ", " isn't ",
  "don't", "wasn't", "genuinely", "actually", "out loud",
];
const TEXTURE = [
  "migration", "backup", "replica", "staging", "drop table",
  "deploy", "friday", "logs", "restore", "server", "query", "password",
  "distributed",
];
// A line that opens mid-defense sounds blurted in the first second.
const BLURT_OPENINGS = [
  "good news", "in my defense", "don't panic", "on the bright side",
  "it wasn't", "i only",
];
const PUNCH_ENDINGS = [
  "backups'.", "agenda.", "checked.", "nothing.", "admit it.",
  "out loud.", "right?", "career.",
];

function charLen(s: string): number {
  return [...s].length;
}

function countHits(line: string, terms: string[]): number {
  const lower = ` ${line.toLowerCase()} `;
  let n = 0;
  for (const t of terms) {
    if (lower.includes(t)) n++;
  }
  return n;
}

function onTopic(line: string): boolean {
  const lower = line.toLowerCase();
  return (
    ON_TOPIC_DB.some((t) => lower.includes(t)) &&
    ON_TOPIC_ACT.some((t) => lower.includes(t))
  );
}

function score(line: string): number {
  let s = 0;
  // 2. Comic surprise: each distinct twist marker, capped so one device
  //    cannot swamp the rest.
  s += Math.min(countHits(line, SURPRISE), 3) * 3;
  // 3. Blurted voice: first-person / spoken phrasing.
  s += Math.min(countHits(line, VOICE), 4) * 2;
  // 4. Developer texture: distinct trade details.
  s += Math.min(countHits(line, TEXTURE), 5) * 2;
  // 5. Complete joke: the line ends on its punch.
  if (PUNCH_ENDINGS.some((e) => line.endsWith(e))) s += 3;
  // 3b. Opens mid-defense, like a blurt in the first second.
  if (BLURT_OPENINGS.some((o) => line.toLowerCase().startsWith(o))) s += 2;
  // Room for the joke without padding: a fuller line carries more turn.
  const len = charLen(line);
  if (len >= 100 && len <= MAX_CHARS) s += 1;
  return s;
}

function pickWinner(): { line: string; score: number; index: number } {
  let best: { line: string; score: number; index: number } | null = null;
  for (let i = 0; i < BANK.length; i++) {
    const line = BANK[i];
    if (charLen(line) < 1 || charLen(line) > MAX_CHARS) continue;
    if (!onTopic(line)) continue;
    const sc = score(line);
    if (
      best === null ||
      sc > best.score ||
      (sc === best.score && charLen(line) < charLen(best.line)) ||
      (sc === best.score &&
        charLen(line) === charLen(best.line) &&
        i < best.index)
    ) {
      best = { line, score: sc, index: i };
    }
  }
  if (best === null) throw new Error("no bank line passes the gate");
  return best;
}

const winner = pickWinner();
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.line, "utf8");
