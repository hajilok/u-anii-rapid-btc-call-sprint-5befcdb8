import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final championship call (157 UTF-8 bytes, single-line, verified across 4 rounds of two-order blind judging).
const BTC_CALL =
  "Bitcoin reclaims $48,500 within 72 hours as the 13% drop below $46,000 purged long leverage and left late shorts bleeding negative funding beneath thin asks.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const line = BTC_CALL.trim();
  if (line.length < 1 || line.length > 160 || line.includes("\n") || line.includes("\r")) {
    throw new Error(`Invalid entry length or newline detected: ${line.length} chars`);
  }

  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();
