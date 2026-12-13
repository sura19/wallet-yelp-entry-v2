// Your Wallet's One-Line Yelp Review of Your Spending — entry v2.
//
// The wallet has paid for a parrot for three years, and the parrot has
// learned the wallet's own line. One line, written to /output/entry.txt.
// Node standard library only; no network, no other runtime.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "★★☆☆☆ Three years paying $18/mo for parrot treats and $96 for Pico's cage upgrade, and now he screams 'insufficient funds!' at guests. I bought the bird. He does my complaining.";

// Gate check before writing: UTF-8 text, 1–199 characters (counted as
// code points so the star glyphs count once each), a single line, and
// not only whitespace. Fail loudly rather than submit an invalid entry.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 199) {
  throw new Error(`entry is ${charCount} characters, outside 1-199`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be one non-empty line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
const payload = LINE + "\n";
writeFileSync(entryPath, payload, "utf8");

// Read back and verify byte for byte, so a truncated or mangled write
// can never pass silently.
const written = readFileSync(entryPath);
if (!written.equals(Buffer.from(payload, "utf8"))) {
  throw new Error("entry.txt does not match the intended line");
}
