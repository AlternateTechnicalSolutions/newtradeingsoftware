"use client";

import { useState } from "react";
import { Activity, ArrowDownRight, ArrowUpRight, Check, Layers } from "lucide-react";

type WatchlistItem = {
  symbol: string;
  exchange: string;
  price: string;
  delta: string;
  change: string;
  positive: boolean;
  path: string;
  candles: { x: number; open: number; close: number; high: number; low: number }[];
  bid: string;
  ask: string;
};

const WATCHLIST: WatchlistItem[] = [
  {
    symbol: "NIFTY 50",
    exchange: "NSE",
    price: "24,812.35",
    delta: "+206.40 (0.84%)",
    change: "+0.84%",
    positive: true,
    path: "M0,98 L24,91 L48,96 L72,82 L96,86 L120,71 L144,75 L168,58 L192,64 L216,49 L240,54 L264,37 L288,41 L312,24",
    candles: [
      { x: 18, open: 96, close: 88, high: 84, low: 102 },
      { x: 42, open: 89, close: 94, high: 85, low: 99 },
      { x: 66, open: 93, close: 81, high: 77, low: 96 },
      { x: 90, open: 82, close: 86, high: 79, low: 91 },
      { x: 114, open: 85, close: 70, high: 66, low: 88 },
      { x: 138, open: 71, close: 75, high: 68, low: 80 },
      { x: 162, open: 74, close: 57, high: 52, low: 77 },
      { x: 186, open: 58, close: 63, high: 55, low: 68 },
      { x: 210, open: 62, close: 48, high: 44, low: 66 },
      { x: 234, open: 49, close: 53, high: 45, low: 58 },
      { x: 258, open: 52, close: 36, high: 31, low: 55 },
      { x: 282, open: 37, close: 40, high: 33, low: 45 },
      { x: 304, open: 39, close: 23, high: 18, low: 42 },
    ],
    bid: "24,811.80",
    ask: "24,812.90",
  },
  {
    symbol: "BANKNIFTY",
    exchange: "NFO",
    price: "52,190.10",
    delta: "+578.20 (1.12%)",
    change: "+1.12%",
    positive: true,
    path: "M0,104 L24,96 L48,90 L72,94 L96,79 L120,74 L144,66 L168,70 L192,52 L216,47 L240,41 L264,34 L288,28 L312,18",
    candles: [
      { x: 18, open: 103, close: 94, high: 90, low: 108 },
      { x: 42, open: 95, close: 88, high: 83, low: 98 },
      { x: 66, open: 88, close: 93, high: 85, low: 97 },
      { x: 90, open: 92, close: 78, high: 73, low: 95 },
      { x: 114, open: 79, close: 72, high: 68, low: 82 },
      { x: 138, open: 73, close: 64, high: 60, low: 76 },
      { x: 162, open: 65, close: 70, high: 62, low: 74 },
      { x: 186, open: 69, close: 51, high: 47, low: 72 },
      { x: 210, open: 52, close: 45, high: 40, low: 56 },
      { x: 234, open: 46, close: 39, high: 35, low: 49 },
      { x: 258, open: 40, close: 33, high: 28, low: 44 },
      { x: 282, open: 34, close: 26, high: 22, low: 38 },
      { x: 304, open: 27, close: 18, high: 14, low: 31 },
    ],
    bid: "52,188.50",
    ask: "52,191.40",
  },
  {
    symbol: "RELIANCE",
    exchange: "NSE",
    price: "2,914.20",
    delta: "-10.55 (0.36%)",
    change: "-0.36%",
    positive: false,
    path: "M0,34 L24,38 L48,32 L72,46 L96,42 L120,55 L144,51 L168,64 L192,60 L216,74 L240,70 L264,82 L288,78 L312,88",
    candles: [
      { x: 18, open: 32, close: 39, high: 28, low: 44 },
      { x: 42, open: 38, close: 31, high: 27, low: 42 },
      { x: 66, open: 32, close: 46, high: 30, low: 51 },
      { x: 90, open: 45, close: 41, high: 37, low: 49 },
      { x: 114, open: 42, close: 55, high: 39, low: 59 },
      { x: 138, open: 54, close: 50, high: 46, low: 58 },
      { x: 162, open: 51, close: 64, high: 48, low: 69 },
      { x: 186, open: 63, close: 59, high: 55, low: 67 },
      { x: 210, open: 60, close: 74, high: 57, low: 79 },
      { x: 234, open: 73, close: 69, high: 65, low: 77 },
      { x: 258, open: 70, close: 82, high: 66, low: 86 },
      { x: 282, open: 81, close: 77, high: 73, low: 85 },
      { x: 304, open: 78, close: 88, high: 75, low: 94 },
    ],
    bid: "2,914.00",
    ask: "2,914.45",
  },
  {
    symbol: "GOLD",
    exchange: "MCX",
    price: "72,450.00",
    delta: "+374.00 (0.52%)",
    change: "+0.52%",
    positive: true,
    path: "M0,88 L24,84 L48,87 L72,77 L96,74 L120,79 L144,67 L168,62 L192,65 L216,53 L240,49 L264,44 L288,38 L312,32",
    candles: [
      { x: 18, open: 89, close: 83, high: 79, low: 93 },
      { x: 42, open: 84, close: 87, high: 80, low: 91 },
      { x: 66, open: 86, close: 76, high: 72, low: 89 },
      { x: 90, open: 77, close: 73, high: 69, low: 80 },
      { x: 114, open: 74, close: 79, high: 71, low: 83 },
      { x: 138, open: 78, close: 66, high: 62, low: 81 },
      { x: 162, open: 67, close: 61, high: 57, low: 70 },
      { x: 186, open: 62, close: 65, high: 58, low: 69 },
      { x: 210, open: 64, close: 52, high: 48, low: 67 },
      { x: 234, open: 53, close: 48, high: 44, low: 57 },
      { x: 258, open: 49, close: 43, high: 39, low: 52 },
      { x: 282, open: 44, close: 37, high: 33, low: 47 },
      { x: 304, open: 38, close: 31, high: 27, low: 41 },
    ],
    bid: "72,448.00",
    ask: "72,452.00",
  },
  {
    symbol: "USDINR",
    exchange: "CDS",
    price: "83.94",
    delta: "-0.07 (0.08%)",
    change: "-0.08%",
    positive: false,
    path: "M0,48 L24,52 L48,49 L72,56 L96,53 L120,60 L144,58 L168,63 L192,61 L216,66 L240,64 L264,70 L288,68 L312,73",
    candles: [
      { x: 18, open: 47, close: 52, high: 44, low: 56 },
      { x: 42, open: 52, close: 48, high: 45, low: 55 },
      { x: 66, open: 49, close: 56, high: 46, low: 60 },
      { x: 90, open: 55, close: 52, high: 49, low: 58 },
      { x: 114, open: 53, close: 60, high: 50, low: 63 },
      { x: 138, open: 59, close: 57, high: 54, low: 62 },
      { x: 162, open: 58, close: 63, high: 55, low: 67 },
      { x: 186, open: 62, close: 60, high: 57, low: 66 },
      { x: 210, open: 61, close: 66, high: 58, low: 70 },
      { x: 234, open: 65, close: 63, high: 60, low: 69 },
      { x: 258, open: 64, close: 70, high: 61, low: 74 },
      { x: 282, open: 69, close: 67, high: 64, low: 73 },
      { x: 304, open: 68, close: 73, high: 65, low: 78 },
    ],
    bid: "83.9375",
    ask: "83.9425",
  },
  {
    symbol: "BTCUSD",
    exchange: "CRYPTO",
    price: "64,120.50",
    delta: "+1,508.90 (2.41%)",
    change: "+2.41%",
    positive: true,
    path: "M0,106 L24,99 L48,102 L72,85 L96,89 L120,69 L144,74 L168,54 L192,59 L216,41 L240,46 L264,29 L288,33 L312,15",
    candles: [
      { x: 18, open: 105, close: 98, high: 94, low: 109 },
      { x: 42, open: 99, close: 102, high: 95, low: 106 },
      { x: 66, open: 101, close: 84, high: 79, low: 104 },
      { x: 90, open: 85, close: 89, high: 81, low: 93 },
      { x: 114, open: 88, close: 68, high: 63, low: 91 },
      { x: 138, open: 69, close: 74, high: 65, low: 78 },
      { x: 162, open: 73, close: 53, high: 48, low: 76 },
      { x: 186, open: 54, close: 59, high: 50, low: 63 },
      { x: 210, open: 58, close: 40, high: 35, low: 61 },
      { x: 234, open: 41, close: 46, high: 37, low: 50 },
      { x: 258, open: 45, close: 28, high: 23, low: 48 },
      { x: 282, open: 29, close: 33, high: 25, low: 37 },
      { x: 304, open: 32, close: 15, high: 10, low: 35 },
    ],
    bid: "64,118.00",
    ask: "64,123.00",
  },
];

const TIMEFRAMES = ["1m", "5m", "15m", "1H", "1D"];

export function TerminalPreview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [timeframe, setTimeframe] = useState("15m");
  const active = WATCHLIST[activeIndex];
  const strokeColor = active.positive ? "#10B981" : "#EF4444";

  return (
    <div className="relative" aria-label="Preview of the QYNTRO trading terminal">
      {/* Ambient gold & emerald trading desk glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-emerald-500/20 via-gold/15 to-sky-500/15 blur-3xl"
      />

      {/* Terminal frame */}
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0B101D]/95 text-white shadow-[0_30px_90px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl">
        {/* Top window bar */}
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#080C17] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-rose-500/70" />
            <span className="size-2.5 rounded-full bg-amber-400/70" />
            <span className="size-2.5 rounded-full bg-emerald-400/70" />
            <span className="ml-2 flex items-center gap-1.5 font-numeric text-[11px] font-medium text-slate-400">
              <Activity className="size-3.5 text-gold" />
              QYNTRO Terminal
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1 rounded bg-emerald-500/10 px-1.5 py-0.5 font-numeric text-[10px] font-medium text-emerald-400 sm:inline-flex">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              12ms
            </span>
            <span className="rounded border border-white/10 bg-white/[0.05] px-2 py-0.5 text-[10px] font-medium text-slate-300">
              Preview
            </span>
          </div>
        </div>

        <div className="grid sm:grid-cols-[1.25fr_205px]">
          {/* Chart & Order Ticket Pane */}
          <div className="border-b border-white/[0.08] p-5 sm:border-b-0 sm:border-r">
            {/* Instrument header */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-numeric text-xs font-medium text-slate-400">
                    {active.symbol} · {active.exchange}
                  </p>
                  <span className="rounded bg-gold/15 px-1.5 py-0.5 font-numeric text-[10px] font-semibold text-gold">
                    500X
                  </span>
                </div>
                <p className="mt-1 font-numeric text-2xl font-bold tracking-tight text-white">
                  {active.price}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-numeric text-xs font-semibold ${
                  active.positive
                    ? "border border-emerald-500/25 bg-emerald-500/10 text-emerald-400"
                    : "border border-rose-500/25 bg-rose-500/10 text-rose-400"
                }`}
              >
                {active.positive ? (
                  <ArrowUpRight className="size-3.5" />
                ) : (
                  <ArrowDownRight className="size-3.5" />
                )}
                {active.delta}
              </span>
            </div>

            {/* Timeframe toolbar */}
            <div className="mt-4 flex items-center justify-between border-y border-white/[0.06] py-2">
              <div className="flex items-center gap-1">
                {TIMEFRAMES.map((tf) => (
                  <button
                    key={tf}
                    type="button"
                    onClick={() => setTimeframe(tf)}
                    className={`rounded px-2 py-0.5 font-numeric text-[11px] font-medium transition-colors ${
                      timeframe === tf
                        ? "bg-gold/20 text-gold"
                        : "text-slate-400 hover:bg-white/[0.05] hover:text-slate-200"
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>
              <span className="flex items-center gap-1 font-numeric text-[10px] text-slate-500">
                <Layers className="size-3" />
                OHLC
              </span>
            </div>

            {/* Candlestick + Area Chart */}
            <div className="relative mt-3 overflow-hidden rounded-xl border border-white/[0.06] bg-[#070B14] p-2">
              <svg viewBox="0 0 320 120" preserveAspectRatio="none" className="h-36 w-full" aria-hidden>
                <defs>
                  <linearGradient id="qt-area-grad" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor={strokeColor} stopOpacity="0.28" />
                    <stop offset="1" stopColor={strokeColor} stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Horizontal price grid */}
                {[24, 52, 80, 106].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    x2="320"
                    y1={y}
                    y2={y}
                    stroke="white"
                    strokeOpacity="0.05"
                    strokeDasharray="3 3"
                  />
                ))}

                {/* Area gradient */}
                <path d={`${active.path} L312,120 L0,120 Z`} fill="url(#qt-area-grad)" />

                {/* Candlesticks */}
                {active.candles.map((c, idx) => {
                  const bullish = c.close < c.open;
                  const top = Math.min(c.open, c.close);
                  const height = Math.max(Math.abs(c.close - c.open), 3);
                  const color = bullish ? "#10B981" : "#EF4444";
                  return (
                    <g key={idx}>
                      <line x1={c.x} x2={c.x} y1={c.high} y2={c.low} stroke={color} strokeOpacity="0.7" strokeWidth="1.2" />
                      <rect
                        x={c.x - 4}
                        y={top}
                        width="8"
                        height={height}
                        rx="1.5"
                        fill={color}
                        fillOpacity={bullish ? "0.9" : "0.85"}
                      />
                    </g>
                  );
                })}

                {/* Smooth trendline overlay */}
                <path
                  d={active.path}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth="1.6"
                  strokeOpacity="0.85"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>

            {/* Bid / Ask spread + Quick Buy / Sell */}
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div className="group cursor-pointer rounded-xl border border-emerald-500/30 bg-gradient-to-b from-emerald-500 to-emerald-600 px-3 py-2 text-center shadow-lg shadow-emerald-950/50 transition-all hover:brightness-110">
                <span className="block text-sm font-bold text-white">Buy</span>
                <span className="block font-numeric text-[10px] text-emerald-100/90">{active.ask}</span>
              </div>
              <div className="group cursor-pointer rounded-xl border border-rose-500/30 bg-gradient-to-b from-rose-500 to-rose-600 px-3 py-2 text-center shadow-lg shadow-rose-950/50 transition-all hover:brightness-110">
                <span className="block text-sm font-bold text-white">Sell</span>
                <span className="block font-numeric text-[10px] text-rose-100/90">{active.bid}</span>
              </div>
            </div>
          </div>

          {/* Interactive Market Watchlist */}
          <div className="flex flex-col bg-[#080D18]">
            <div className="flex items-center justify-between border-b border-white/[0.06] px-3.5 py-2.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              <span>Watchlist</span>
              <span className="font-numeric text-gold">6 Live</span>
            </div>
            <ul className="divide-y divide-white/[0.05] text-xs">
              {WATCHLIST.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <li key={item.symbol}>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`flex w-full items-center justify-between px-3.5 py-3 text-left transition-colors ${
                        isSelected
                          ? "border-l-2 border-gold bg-white/[0.06]"
                          : "border-l-2 border-transparent hover:bg-white/[0.03]"
                      }`}
                    >
                      <span>
                        <span className={`block font-semibold ${isSelected ? "text-white" : "text-slate-200"}`}>
                          {item.symbol}
                        </span>
                        <span className="font-numeric text-[10px] text-slate-500">{item.exchange}</span>
                      </span>
                      <span className="text-right font-numeric">
                        <span className="block font-medium text-white">{item.price}</span>
                        <span className={item.positive ? "text-emerald-400" : "text-rose-400"}>{item.change}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Floating execution confirmation toast */}
      <div className="absolute -bottom-6 -left-3 hidden items-center gap-3 rounded-xl border border-emerald-500/30 bg-[#0C1324]/95 px-4 py-3 text-white shadow-2xl shadow-black/70 backdrop-blur-xl sm:flex">
        <span className="grid size-9 place-items-center rounded-full border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
          <Check className="size-4" />
        </span>
        <div>
          <p className="text-sm font-semibold text-white">Order executed</p>
          <p className="font-numeric text-xs text-slate-400">BUY 50 RELIANCE @ 2,914.20</p>
        </div>
      </div>
    </div>
  );
}
