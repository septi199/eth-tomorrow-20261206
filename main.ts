// ETH Tomorrow — Sharpest Price Call Wins $3
// Entry: one short ETH forecast for 7 Dec 2026, built from three named
// parts — the call, the thesis, and the invalidation — and written
// deterministically to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
//
// Anchor (checked 6 Dec 2026, ~07:15 WIB): ETH ~$1,335, down ~5% in 24h,
// daily RSI 16, 24h range $1,243-$1,425; Dec 5 close $1,413, low $1,243;
// US spot ETH ETFs saw $70M net outflows on 4 Dec.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 600;

interface ForecastParts {
  call: string;
  thesis: string;
  invalidation: string;
}

const FORECAST: ForecastParts = {
  call: "ETH closes 7 Dec at $1,290.",
  thesis:
    "Anchor: $1,335 now, down ~5% in 24h with daily RSI at 16 \u2014 the " +
    "oversold snap-back already faded at $1,385\u2013$1,400 resistance (the " +
    "Dec 5 open), and sellers reload into every bounce while spot ETFs " +
    "bleed ($70M out on 4 Dec). Momentum is still down ~19% on the week, " +
    "so the path is a slow bleed that retests the $1,243 low before buyers " +
    "step in near $1,290.",
  invalidation: "Wrong if: a daily close above $1,425, the 6 Dec high.",
};

function composeEntry(parts: ForecastParts): string {
  return [parts.call, parts.thesis, parts.invalidation].join(" ");
}

function writeEntry(text: string): string {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${text.length}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  return outPath;
}

const entry = composeEntry(FORECAST);
const writtenTo = writeEntry(entry);
console.log(`wrote ${writtenTo} (${entry.length} chars)`);
