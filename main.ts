import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line of copy pitching Solana to someone who has never
// used the network. Tournament winner D13 (5-0): names a real Solana
// strength — 400ms settlement — and lands it with an everyday image.
const LINE =
  "Solana settles in 400 milliseconds. Your group chat takes longer to agree on dinner.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";

// Self-check the gate before writing: UTF-8 text, 1–200 chars, one line.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`entry line fails the gate: ${LINE.length} chars`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
