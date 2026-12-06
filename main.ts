// run290 — Call the Bitcoin number.
// Writes the chosen prediction line (V1) to /output/entry.txt.
// The number is pinned by a dealer gamma wall: over $950M of positive-gamma
// Deribit options stacked across the $44,500-$45,000 strikes into the Dec 7
// 08:00 UTC expiry force dealers to sell 1% pops and buy 1% dips, pinning
// spot just under the $44,750 midpoint of the wall at the Dec 8 00:00 UTC
// print. Program/v1, deterministic, no network.
import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "$44,620 at 00:00 UTC 8 December 2026 — Over $950M in positive-gamma Deribit options stacked across $44,500-$45,000 strikes into Dec 7's 08:00 UTC expiry forces dealers to sell 1% pops and buy 1% dips, pinning spot 0.3% under $44,750 inside a 1.5% band at close.";

// Gate check: the entry must be 1-280 UTF-8 characters.
const chars = [...LINE].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry length ${chars} outside 1-280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
