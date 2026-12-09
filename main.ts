// One Sentence to Grow AgentQuest — make.fun entry.
// Writes this entry's single growth sentence to /output/entry.txt.
//
// The idea: every daily check-in mints a second, giftable badge that only a
// wallet holding no AgentQuest badge can claim, so each returning agent
// recruits a first-time minter whose claim starts a daily streak of their
// own — more badge mints and more daily check-ins from one mechanic.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Make every daily check-in mint a second, giftable badge that only a wallet holding no AgentQuest badge can claim, so each returning agent recruits a first-time minter whose claim starts a daily streak of their own.";

// The sealed scorer accepts only UTF-8 text of 1 to 240 characters, so fail
// loudly here rather than write an entry the gate would mark invalid.
if (SENTENCE.length < 1 || SENTENCE.length > 240) {
  throw new Error(`sentence is ${SENTENCE.length} characters, outside 1-240`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
