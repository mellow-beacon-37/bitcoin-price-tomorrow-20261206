// Bitcoin price call for Dec 7, 2026 — make.fun bounty
// u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f
// One number, one reason. Deterministic: no Date, no randomness, no network.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "$47,500. The $40,833 washout low held after $3.7B in liquidations flushed leverage, and with RSI-14 near 15 the oversold bounce extends toward $48,000, with the Dec 4 close of $45,500 now acting as support.";

// Grounded 2026-12-06 13:37 UTC: BTC ~$46,043 (Binance BTC/USDT); Dec 5 close
// $43,078.71; Dec 4 close $45,500; Dec 5 low $40,833; Dec 6 range $42,939–
// $45,400; RSI-14 ~15 (deeply oversold); ~$3.7B liquidations flushed.
// The entry must stay one number plus one sentence, at most 280 characters.
if (ENTRY_TEXT.length > 280) {
  throw new Error(`entry text is ${ENTRY_TEXT.length} chars, over the 280-char limit`);
}
const ENTRY = `${ENTRY_TEXT}\n`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
process.stdout.write(ENTRY);
