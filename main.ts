// Flow-first read, drafted 9 Dec 2026 after the bounce.
// Spot reference was in the low sixties; supply, not chart shape, leads here.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const bearishFlowCall =
  "SOL falls to $58.90 tomorrow, Dec 10: $12.22M of Dec 8 ETF outflows plus Forward's 636,000 SOL to FalconX hit thin bids after a 6.5% bounce to $62.71.";

const destination = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, bearishFlowCall, "utf8");
