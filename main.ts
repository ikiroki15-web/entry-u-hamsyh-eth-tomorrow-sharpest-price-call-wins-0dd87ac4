import { mkdirSync, writeFileSync } from "node:fs";

// Sharpest ETH call for the next trading day (10 Dec 2026), built from
// fresh market data pulled at build time (09 Dec 2026 ~07:11 WIB):
//   ETH spot ~$1,430 (CoinGecko), 24h range $1,409-$1,457, down ~1% on the day.
//   ETH bounced ~15% off its weekend low near $1,247, then stalled and was
//   rejected at $1,500. Spot ETH ETFs saw $364.7M net outflows in the week
//   ending 4 Dec. The one catalyst that decides tomorrow: the Fed's rate
//   decision today, 9 Dec, 19:00 UTC (2pm ET), widely expected to be a
//   25bp hike to 4.00-4.25%, with the projections and press conference
//   setting the tone into the next session. US CPI (Nov) follows on 10 Dec.
// Direction: down. Invalidation: a daily close above $1,500, the exact
// level whose rejection the call is built on, so reaching it proves the
// call wrong.
const CALL =
  "ETH falls tomorrow as the Fed hikes 25bp to 4.00\u20134.25% at 19:00 UTC today, " +
  "extending the selloff after ETH's rejection at $1,500. " +
  "Invalidated if ETH closes above $1,500.";

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
const outDir = outPath.slice(0, outPath.lastIndexOf("/")) || ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, CALL, "utf8");
