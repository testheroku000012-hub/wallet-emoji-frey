// One Emoji for Your Wallet Today — make.fun bounty
// u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
//
// Exactly one emoji: the melting face. My wallet today is not bleeding,
// not frozen, not empty in a dramatic way — it is quietly melting away,
// drip by drip, while I watch. Funny, painfully accurate, and every
// trader recognises it instantly: the portfolio that melts in your hands.
//
// Single codepoint U+1FAE0 (🫠), no variation selector, no ZWJ sequence,
// no trailing newline, no space — just the one emoji.
import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "🫠"; // U+1FAE0 MELTING FACE

// Guard: the gate demands exactly one emoji and nothing else —
// fail loudly instead of writing a bad entry.
if ([...EMOJI].length !== 1) {
  throw new Error(`expected exactly one emoji, got ${[...EMOJI].length} code points`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");
