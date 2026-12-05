import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One-line BTC price call generator for make.fun's
// "Rapid BTC Call Sprint" bounty.
// Deterministic: every run writes the exact same line.

// Final entry (round 2: "and a break of $46,000" -> "and the
// $46,000 break" — same facts, one word lighter; 128 chars -> 127).
// Center: the $42,000 intraday low. Twist: after the breakdown,
// every bounce is a sell until buyers defend that low.
const ENTRY =
  "Bitcoin slides to $42,000 by Monday: after a 13% day and the $46,000 break, every bounce is a sell until buyers defend the low.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = ENTRY;

// Length guard: entry must be 1-160 characters.
if (entry.length === 0 || entry.length > 160) {
  console.error(`entry must be 1-160 characters, got ${entry.length}`);
  process.exit(1);
}

// Single-line guard: no newline characters, not all whitespace.
if (entry.includes("\n") || entry.includes("\r") || entry.trim().length === 0) {
  console.error("entry must be a single non-blank line");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${join(outputDir, "entry.txt")}`);
