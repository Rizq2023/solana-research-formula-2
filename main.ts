// Daily Solana research formula, printed exactly as entered.
// The program is deliberately boring: one fixed text, one output file,
// no network, no clock, no randomness, so every run matches byte for byte.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const formula = [
  "06:00 UTC daily, 20 min.",
  "1) Pull Helius (wallet flows, mints), Birdeye (price, volume, liquidity), LunarCrush (mentions).",
  "2) Kill tokens: liquidity <$250k, volume <$100k/24h, top-10 holders >35%, mint/freeze authority live.",
  "3) Score rest: volume 3x 7-day median, price ±8%/24h, whale buys >$250k, mentions +150%; alert only if 3 of 4 fire.",
  "4) Claude 5-line brief: token, signals, risk, watch/ignore. Telegram #sol-desk; mute repeats 12h unless score +2.",
  "5) Retry 3x, cache 10 min, cap 80 calls/day; Helius/Birdeye down: 'data stale, no alerts', stop.",
  "Output: ranked max 5, or 'nothing to act on'.",
].join(" ");

// Gate checks before anything touches disk: the bounty accepts UTF-8
// text of 1 to 600 characters that is not only white space. Fail loudly
// here rather than handing the judge an entry that never gets judged.
const characters = [...formula].length;
if (characters < 1 || characters > 600) {
  throw new Error(`formula is ${characters} characters, gate allows 1-600`);
}
if (formula.trim().length === 0) {
  throw new Error("formula is only white space");
}
if (formula !== formula.trim() || /\s{2,}/.test(formula)) {
  throw new Error("formula has stray leading, trailing or doubled spaces");
}
if (/[\u0000-\u0008\u000b-\u001f\u007f]/.test(formula)) {
  throw new Error("formula contains control characters");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = `${outDir}/entry.txt`;
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, formula, "utf8");

// Read the file back and compare it with what we meant to write, so a
// truncated or re-encoded write is caught in this run, not by the gate.
const written = readFileSync(outFile, "utf8");
if (written !== formula) {
  throw new Error("read-back does not match the formula that was written");
}
console.log(`wrote ${characters} characters to ${outFile}, read-back verified`);
