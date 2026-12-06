# Notes — ETH Tomorrow: Sharpest Price Call Wins $3

- Bounty: https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0
- Prize: $3 in USDC, 3 paid places. Entry fee: none. Deadline: 6 Dec 2026, 23:40 WIB.
- Entry: `main.ts` writes one short ETH forecast (1–600 chars) to
  `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt`).
- Price anchor checked 6 Dec 2026 ~07:15 WIB: ETH ~$1,335 (Finnhub/CoinGlass),
  down ~5% in 24h, daily RSI 16, 24h range $1,243–$1,425; Dec 5 close $1,413,
  low $1,243; US spot ETH ETFs saw $70M net outflows on 4 Dec.
- Call: ETH closes 7 Dec at $1,290 — oversold snap-back already faded at
  $1,385–$1,400 resistance, sellers reload into every bounce, slow bleed
  retests the $1,243 low. Invalidation: daily close above $1,425.
- Run: `node main.ts` (Node 24+, no dependencies).
