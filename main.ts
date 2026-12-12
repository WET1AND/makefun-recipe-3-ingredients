// Iteration v2: new dish (cacio e pepe). Grams for all three
// ingredients, 30-second pepper toast, off-heat emulsion with
// pasta water, and a $24 trattoria price anchor.
// Parent review: off-heat tossing is the one technique that stops
// pecorino clumping, so the line teaches while it sells the dish.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 160;

const line =
  "200g spaghetti, 80g pecorino, 2g cracked pepper: toast 30 seconds, toss off heat with 120ml pasta water till glossy — $24 Roman trattoria, no cream.";
if (line.length > 160) throw new Error("entry too long: " + line.length);

// No cream is the authenticity claim Roman cooks actually make,
// and 120ml of starchy water is what replaces it in the emulsion.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line.length, line);
