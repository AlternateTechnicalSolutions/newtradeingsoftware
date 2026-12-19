"use client";

import { useState } from "react";
import { Activity, ArrowDownRight, ArrowUpRight, Check, Flame, Shield } from "lucide-react";

type WatchlistItem = {
  symbol: string;
  exchange: string;
  price: string;
  delta: string;
  change: string;
  positive: boolean;
  open: string;
  high: string;
  low: string;
  path: string;
  maPath: string;
  candles: { x: number; open: number; close: number; high: number; low: number; vol: number }[];
  bids: [string, string, number][];
  asks: [string, string, number][];
};

const WATCHLIST: WatchlistItem[] = [
  {
    symbol: "NIFTY 50",
    exchange: "NSE",
    price: "24,812.35",
    delta: "+206.40 (0.84%)",
    change: "+0.84%",
    positive: true,
    open: "24,620.00",
    high: "24,845.10",
    low: "24,598.40",
    path: "M10,118 L38,108 L66,114 L94,96 L122,102 L150,84 L178,89 L206,68 L234,74 L262,56 L290,62 L318,44 L346,49 L374,32 L402,38 L430,22",
    maPath: "M10,124 Q110,104 220,76 T430,30",
    candles: [
      { x: 24, open: 118, close: 108, high: 102, low: 124, vol: 22 },
      { x: 52, open: 109, close: 114, high: 104, low: 120, vol: 16 },
      { x: 80, open: 113, close: 96, high: 91, low: 117, vol: 32 },
      { x: 108, open: 97, close: 102, high: 93, low: 107, vol: 18 },
      { x: 136, open: 101, close: 84, high: 79, low: 104, vol: 38 },
      { x: 164, open: 85, close: 89, high: 80, low: 95, vol: 20 },
      { x: 192, open: 88, close: 68, high: 62, low: 92, vol: 44 },
      { x: 220, open: 69, close: 74, high: 64, low: 79, vol: 24 },
      { x: 248, open: 73, close: 56, high: 50, low: 77, vol: 36 },
      { x: 276, open: 57, close: 62, high: 52, low: 67, vol: 21 },
      { x: 304, open: 61, close: 44, high: 38, low: 65, vol: 40 },
      { x: 332, open: 45, close: 49, high: 40, low: 54, vol: 25 },
      { x: 360, open: 48, close: 32, high: 27, low: 52, vol: 46 },
      { x: 388, open: 33, close: 38, high: 28, low: 43, vol: 28 },
      { x: 416, open: 37, close: 22, high: 16, low: 40, vol: 50 },
    ],
    asks: [
      ["24,814.10", "425", 78],
      ["24,813.45", "310", 56],
      ["24,812.90", "185", 34],
    ],
    bids: [
      ["24,811.80", "290", 52],
      ["24,811.20", "460", 84],
      ["24,810.50", "520", 95],
    ],
  },
  {
    symbol: "BANKNIFTY",
    exchange: "NFO",
    price: "52,190.10",
    delta: "+578.20 (1.12%)",
    change: "+1.12%",
    positive: true,
    open: "51,640.00",
    high: "52,240.00",
    low: "51,580.25",
    path: "M10,124 L38,116 L66,106 L94,111 L122,94 L150,88 L178,78 L206,83 L234,64 L262,58 L290,50 L318,42 L346,35 L374,28 L402,24 L430,16",
    maPath: "M10,128 Q120,102 230,72 T430,22",
    candles: [
      { x: 24, open: 124, close: 114, high: 110, low: 129, vol: 26 },
      { x: 52, open: 115, close: 104, high: 99, low: 119, vol: 34 },
      { x: 80, open: 105, close: 111, high: 101, low: 116, vol: 20 },
      { x: 108, open: 110, close: 92, high: 88, low: 114, vol: 42 },
      { x: 136, open: 93, close: 86, high: 81, low: 97, vol: 28 },
      { x: 164, open: 87, close: 76, high: 72, low: 91, vol: 36 },
      { x: 192, open: 77, close: 83, high: 73, low: 88, vol: 22 },
      { x: 220, open: 82, close: 62, high: 57, low: 85, vol: 48 },
      { x: 248, open: 63, close: 56, high: 51, low: 67, vol: 30 },
      { x: 276, open: 57, close: 48, high: 43, low: 61, vol: 35 },
      { x: 304, open: 49, close: 40, high: 36, low: 53, vol: 38 },
      { x: 332, open: 41, close: 34, high: 29, low: 45, vol: 32 },
      { x: 360, open: 35, close: 27, high: 22, low: 39, vol: 44 },
      { x: 388, open: 28, close: 23, high: 18, low: 32, vol: 36 },
      { x: 416, open: 24, close: 16, high: 12, low: 28, vol: 52 },
    ],
    asks: [
      ["52,193.00", "210", 62],
      ["52,192.10", "165", 48],
      ["52,191.40", "120", 35],
    ],
    bids: [
      ["52,188.50", "245", 72],
      ["52,187.00", "310", 88],
      ["52,185.80", "340", 96],
    ],
  },
  {
    symbol: "RELIANCE",
    exchange: "NSE",
    price: "2,914.20",
    delta: "-10.55 (0.36%)",
    change: "-0.36%",
    positive: false,
    open: "2,928.00",
    high: "2,934.60",
    low: "2,908.15",
    path: "M10,32 L38,40 L66,34 L94,50 L122,45 L150,62 L178,57 L206,74 L234,68 L262,84 L290,79 L318,94 L346,89 L374,102 L402,98 L430,110",
    maPath: "M10,36 Q125,54 235,76 T430,104",
    candles: [
      { x: 24, open: 30, close: 40, high: 26, low: 45, vol: 28 },
      { x: 52, open: 39, close: 33, high: 28, low: 43, vol: 18 },
      { x: 80, open: 34, close: 50, high: 31, low: 55, vol: 36 },
      { x: 108, open: 49, close: 44, high: 40, low: 53, vol: 22 },
      { x: 136, open: 45, close: 62, high: 42, low: 67, vol: 40 },
      { x: 164, open: 61, close: 56, high: 52, low: 65, vol: 24 },
      { x: 192, open: 57, close: 74, high: 54, low: 79, vol: 44 },
      { x: 220, open: 73, close: 67, high: 63, low: 77, vol: 20 },
      { x: 248, open: 68, close: 84, high: 65, low: 89, vol: 38 },
      { x: 276, open: 83, close: 78, high: 74, low: 87, vol: 26 },
      { x: 304, open: 79, close: 94, high: 76, low: 99, vol: 42 },
      { x: 332, open: 93, close: 88, high: 84, low: 97, vol: 25 },
      { x: 360, open: 89, close: 102, high: 86, low: 107, vol: 36 },
      { x: 388, open: 101, close: 97, high: 93, low: 105, vol: 22 },
      { x: 416, open: 98, close: 110, high: 95, low: 116, vol: 46 },
    ],
    asks: [
      ["2,914.90", "850", 90],
      ["2,914.65", "620", 66],
      ["2,914.45", "410", 44],
    ],
    bids: [
      ["2,914.00", "380", 40],
      ["2,913.75", "540", 58],
      ["2,913.40", "710", 76],
    ],
  },
  {
    symbol: "GOLD",
    exchange: "MCX",
    price: "72,450.00",
    delta: "+374.00 (0.52%)",
    change: "+0.52%",
    positive: true,
    open: "72,090.00",
    high: "72,510.00",
    low: "72,020.00",
    path: "M10,104 L38,98 L66,102 L94,90 L122,86 L150,92 L178,78 L206,72 L234,76 L262,62 L290,57 L318,50 L346,44 L374,38 L402,34 L430,26",
    maPath: "M10,108 Q125,90 235,68 T430,32",
    candles: [
      { x: 24, open: 105, close: 97, high: 93, low: 110, vol: 24 },
      { x: 52, open: 98, close: 102, high: 94, low: 107, vol: 18 },
      { x: 80, open: 101, close: 89, high: 84, low: 104, vol: 34 },
      { x: 108, open: 90, close: 85, high: 80, low: 94, vol: 26 },
      { x: 136, open: 86, close: 92, high: 82, low: 97, vol: 20 },
      { x: 164, open: 91, close: 77, high: 72, low: 94, vol: 38 },
      { x: 192, open: 78, close: 71, high: 66, low: 82, vol: 30 },
      { x: 220, open: 72, close: 76, high: 68, low: 80, vol: 22 },
      { x: 248, open: 75, close: 61, high: 56, low: 78, vol: 42 },
      { x: 276, open: 62, close: 56, high: 51, low: 66, vol: 28 },
      { x: 304, open: 57, close: 49, high: 44, low: 61, vol: 34 },
      { x: 332, open: 50, close: 43, high: 38, low: 54, vol: 30 },
      { x: 360, open: 44, close: 37, high: 32, low: 48, vol: 36 },
      { x: 388, open: 38, close: 33, high: 28, low: 42, vol: 32 },
      { x: 416, open: 34, close: 26, high: 21, low: 38, vol: 44 },
    ],
    asks: [
      ["72,456.00", "42", 70],
      ["72,454.00", "28", 48],
      ["72,452.00", "19", 32],
    ],
    bids: [
      ["72,448.00", "35", 60],
      ["72,445.00", "51", 84],
      ["72,442.00", "60", 96],
    ],
  },
  {
    symbol: "USDINR",
    exchange: "CDS",
    price: "83.94",
    delta: "-0.07 (0.08%)",
    change: "-0.08%",
    positive: false,
    open: "84.01",
    high: "84.03",
    low: "83.92",
    path: "M10,48 L38,54 L66,50 L94,60 L122,56 L150,66 L178,63 L206,72 L234,69 L262,78 L290,74 L318,84 L346,80 L374,89 L402,86 L430,94",
    maPath: "M10,52 Q125,62 235,74 T430,90",
    candles: [
      { x: 24, open: 47, close: 54, high: 43, low: 58, vol: 20 },
      { x: 52, open: 54, close: 49, high: 45, low: 57, vol: 16 },
      { x: 80, open: 50, close: 60, high: 47, low: 64, vol: 28 },
      { x: 108, open: 59, close: 55, high: 52, low: 63, vol: 18 },
      { x: 136, open: 56, close: 66, high: 53, low: 70, vol: 32 },
      { x: 164, open: 65, close: 62, high: 58, low: 69, vol: 22 },
      { x: 192, open: 63, close: 72, high: 60, low: 76, vol: 30 },
      { x: 220, open: 71, close: 68, high: 65, low: 75, vol: 20 },
      { x: 248, open: 69, close: 78, high: 66, low: 82, vol: 34 },
      { x: 276, open: 77, close: 73, high: 70, low: 81, vol: 24 },
      { x: 304, open: 74, close: 84, high: 71, low: 88, vol: 36 },
      { x: 332, open: 83, close: 79, high: 76, low: 87, vol: 22 },
      { x: 360, open: 80, close: 89, high: 77, low: 93, vol: 32 },
      { x: 388, open: 88, close: 85, high: 82, low: 92, vol: 20 },
      { x: 416, open: 86, close: 94, high: 83, low: 98, vol: 38 },
    ],
    asks: [
      ["83.9475", "1,400", 88],
      ["83.9450", "980", 62],
      ["83.9425", "640", 40],
    ],
    bids: [
      ["83.9375", "720", 46],
      ["83.9350", "1,120", 72],
      ["83.9325", "1,350", 86],
    ],
  },
  {
    symbol: "BTCUSD",
    exchange: "CRYPTO",
    price: "64,120.50",
    delta: "+1,508.90 (2.41%)",
    change: "+2.41%",
    positive: true,
    open: "62,611.60",
    high: "64,380.00",
    low: "62,490.00",
    path: "M10,126 L38,116 L66,120 L94,98 L122,104 L150,80 L178,86 L206,62 L234,68 L262,46 L290,52 L318,34 L346,39 L374,24 L402,29 L430,14",
    maPath: "M10,130 Q120,104 230,68 T430,22",
    candles: [
      { x: 24, open: 126, close: 115, high: 110, low: 130, vol: 30 },
      { x: 52, open: 116, close: 120, high: 111, low: 125, vol: 22 },
      { x: 80, open: 119, close: 97, high: 91, low: 123, vol: 44 },
      { x: 108, open: 98, close: 104, high: 93, low: 109, vol: 26 },
      { x: 136, open: 103, close: 79, high: 73, low: 107, vol: 48 },
      { x: 164, open: 80, close: 86, high: 75, low: 91, vol: 28 },
      { x: 192, open: 85, close: 61, high: 55, low: 89, vol: 52 },
      { x: 220, open: 62, close: 68, high: 57, low: 73, vol: 30 },
      { x: 248, open: 67, close: 45, high: 39, low: 71, vol: 46 },
      { x: 276, open: 46, close: 52, high: 41, low: 57, vol: 28 },
      { x: 304, open: 51, close: 33, high: 27, low: 55, vol: 44 },
      { x: 332, open: 34, close: 39, high: 29, low: 44, vol: 30 },
      { x: 360, open: 38, close: 23, high: 17, low: 42, vol: 50 },
      { x: 388, open: 24, close: 29, high: 19, low: 34, vol: 32 },
      { x: 416, open: 28, close: 14, high: 10, low: 32, vol: 56 },
    ],
    asks: [
      ["64,126.00", "1.84", 74],
      ["64,124.50", "1.22", 52],
      ["64,123.00", "0.85", 36],
    ],
    bids: [
      ["64,118.00", "1.45", 58],
      ["64,116.50", "2.10", 84],
      ["64,115.00", "2.48", 96],
    ],
  },
];

const TIMEFRAMES = ["1m", "5m", "15m", "1H", "1D"];

export function TerminalPreview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [timeframe, setTimeframe] = useState("15m");
  const [side, setSide] = useState<"BUY" | "SELL">("BUY");
  const active = WATCHLIST[activeIndex];
  const strokeColor = active.positive ? "#10B981" : "#F43F5E";

  return (
    <div className="relative mx-auto max-w-6xl" aria-label="Preview of the QYNTRO trading terminal">
      {/* Dramatic aurora halo behind the workstation */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-6 -inset-y-4 rounded-[2.5rem] bg-gradient-to-r from-emerald-500/20 via-cyan-500/15 to-gold/20 blur-3xl"
      />

      {/* Wide 3-pane pro trading workstation */}
      <div className="relative overflow-hidden rounded-3xl border border-white/[0.12] bg-[#070C17]/95 text-white shadow-[0_40px_120px_-20px_rgba(0,0,0,0.95)] backdrop-blur-2xl">
        {/* Top workstation bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#050811] px-5 py-3">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-rose-500/80" />
              <span className="size-2.5 rounded-full bg-amber-400/80" />
              <span className="size-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <span className="h-4 w-px bg-white/10" aria-hidden />
            <span className="flex items-center gap-2 font-numeric text-xs font-semibold tracking-wide text-slate-200">
              <Activity className="size-3.5 text-emerald-400" />
              QYNTRO Terminal
            </span>
          </div>

          <div className="hidden items-center gap-5 font-numeric text-[11px] text-slate-400 md:flex">
            <span>
              O <strong className="text-slate-200">{active.open}</strong>
            </span>
            <span>
              H <strong className="text-emerald-400">{active.high}</strong>
            </span>
            <span>
              L <strong className="text-rose-400">{active.low}</strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-numeric text-[10px] font-semibold text-emerald-400">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              12ms · LIVE FEED
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 text-[10px] font-medium text-slate-300">
              Preview
            </span>
          </div>
        </div>

        {/* 3-Pane Desktop Grid: Watchlist | Chart | Order Book & Ticket */}
        <div className="grid lg:grid-cols-[235px_1fr_255px]">
          {/* LEFT PANE: Market Watchlist */}
          <div className="border-b border-white/[0.08] bg-[#060A14] lg:border-b-0 lg:border-r">
            <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5 font-numeric text-[10px] font-semibold uppercase tracking-widest text-slate-400">
              <span>Watchlist</span>
              <span className="text-emerald-400">6 Active</span>
            </div>
            <ul className="grid grid-cols-2 divide-y divide-white/[0.05] text-xs sm:grid-cols-3 lg:grid-cols-1">
              {WATCHLIST.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <li key={item.symbol}>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`flex w-full items-center justify-between px-4 py-3 text-left transition-all ${
                        isSelected
                          ? "border-l-2 border-emerald-400 bg-emerald-500/[0.08]"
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

          {/* CENTER PANE: Main Candlestick & Volume Chart */}
          <div className="flex flex-col justify-between border-b border-white/[0.08] p-5 lg:border-b-0 lg:border-r">
            {/* Active symbol bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-lg font-bold text-white">{active.symbol}</span>
                  <span className="rounded bg-white/[0.06] px-1.5 py-0.5 font-numeric text-[10px] text-slate-300">
                    {active.exchange}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded bg-gold/15 px-1.5 py-0.5 font-numeric text-[10px] font-semibold text-gold">
                    <Flame className="size-2.5" /> 500X
                  </span>
                </div>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <span className="font-numeric text-3xl font-bold tracking-tight text-white">{active.price}</span>
                  <span
                    className={`inline-flex items-center gap-0.5 font-numeric text-xs font-semibold ${
                      active.positive ? "text-emerald-400" : "text-rose-400"
                    }`}
                  >
                    {active.positive ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}
                    {active.delta}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-white/[0.03] p-1">
                {TIMEFRAMES.map((tf) => (
                  <button
                    key={tf}
                    type="button"
                    onClick={() => setTimeframe(tf)}
                    className={`rounded-md px-2.5 py-1 font-numeric text-[11px] font-semibold transition-colors ${
                      timeframe === tf
                        ? "bg-emerald-500 text-[#030712]"
                        : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>

            {/* Chart canvas */}
            <div className="relative mt-4 overflow-hidden rounded-2xl border border-white/[0.07] bg-[#040812] p-3">
              <svg viewBox="0 0 440 165" preserveAspectRatio="none" className="h-48 w-full sm:h-52" aria-hidden>
                <defs>
                  <linearGradient id="qt-workstation-area" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor={strokeColor} stopOpacity="0.24" />
                    <stop offset="1" stopColor={strokeColor} stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Grid lines */}
                {[28, 60, 92, 124].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    x2="440"
                    y1={y}
                    y2={y}
                    stroke="white"
                    strokeOpacity="0.05"
                    strokeDasharray="3 3"
                  />
                ))}

                {/* Area under curve */}
                <path d={`${active.path} L430,145 L10,145 Z`} fill="url(#qt-workstation-area)" />

                {/* Moving average smooth gold line */}
                <path
                  d={active.maPath}
                  fill="none"
                  stroke="#F5C84C"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  strokeOpacity="0.7"
                />

                {/* Volume bars at bottom */}
                {active.candles.map((c, idx) => {
                  const bullish = c.close < c.open;
                  const h = c.vol * 0.45;
                  return (
                    <rect
                      key={`v-${idx}`}
                      x={c.x - 5}
                      y={162 - h}
                      width="10"
                      height={h}
                      rx="1.5"
                      fill={bullish ? "#10B981" : "#F43F5E"}
                      fillOpacity="0.22"
                    />
                  );
                })}

                {/* Candlesticks */}
                {active.candles.map((c, idx) => {
                  const bullish = c.close < c.open;
                  const top = Math.min(c.open, c.close);
                  const height = Math.max(Math.abs(c.close - c.open), 3.5);
                  const color = bullish ? "#10B981" : "#F43F5E";
                  return (
                    <g key={idx}>
                      <line x1={c.x} x2={c.x} y1={c.high} y2={c.low} stroke={color} strokeOpacity="0.75" strokeWidth="1.3" />
                      <rect x={c.x - 4.5} y={top} width="9" height={height} rx="1.5" fill={color} />
                    </g>
                  );
                })}
              </svg>

              {/* Integrated execution confirmation strip */}
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.08] px-3.5 py-2">
                <div className="flex items-center gap-2.5">
                  <span className="grid size-6 place-items-center rounded-full bg-emerald-500/20 text-emerald-400">
                    <Check className="size-3.5" />
                  </span>
                  <span className="text-xs font-semibold text-white">Order executed</span>
                  <span className="font-numeric text-xs text-emerald-300">BUY 50 RELIANCE @ 2,914.20</span>
                </div>
                <span className="flex items-center gap-1 font-numeric text-[10px] text-slate-400">
                  <Shield className="size-3 text-gold" /> Risk Guard ON
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT PANE: Level 2 Market Depth & Order Ticket */}
          <div className="flex flex-col justify-between bg-[#060A14] p-4">
            <div>
              <div className="flex items-center justify-between pb-2.5 font-numeric text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                <span>Order Book</span>
                <span className="text-slate-500">Qty</span>
              </div>

              {/* Asks */}
              <div className="space-y-1 font-numeric text-[11px]">
                {active.asks.map(([p, q, pct]) => (
                  <div key={p} className="relative flex items-center justify-between overflow-hidden rounded px-2 py-1">
                    <span
                      aria-hidden
                      style={{ width: `${pct}%` }}
                      className="pointer-events-none absolute inset-y-0 right-0 bg-rose-500/15"
                    />
                    <span className="relative text-rose-400">{p}</span>
                    <span className="relative text-slate-300">{q}</span>
                  </div>
                ))}
              </div>

              {/* Mid price divider */}
              <div className="my-2 flex items-center justify-between border-y border-white/[0.06] px-2 py-1.5 font-numeric text-xs">
                <span className={`font-bold ${active.positive ? "text-emerald-400" : "text-rose-400"}`}>
                  {active.price}
                </span>
                <span className="text-[10px] text-slate-500">SPREAD 0.01%</span>
              </div>

              {/* Bids */}
              <div className="space-y-1 font-numeric text-[11px]">
                {active.bids.map(([p, q, pct]) => (
                  <div key={p} className="relative flex items-center justify-between overflow-hidden rounded px-2 py-1">
                    <span
                      aria-hidden
                      style={{ width: `${pct}%` }}
                      className="pointer-events-none absolute inset-y-0 right-0 bg-emerald-500/15"
                    />
                    <span className="relative text-emerald-400">{p}</span>
                    <span className="relative text-slate-300">{q}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Instant Buy / Sell Action */}
            <div className="mt-4 space-y-2.5 border-t border-white/[0.08] pt-3.5">
              <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-white/[0.04] p-1">
                <button
                  type="button"
                  onClick={() => setSide("BUY")}
                  className={`rounded-lg py-2 text-xs font-bold transition-all ${
                    side === "BUY"
                      ? "bg-emerald-500 text-[#030712] shadow-lg shadow-emerald-500/25"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Buy
                </button>
                <button
                  type="button"
                  onClick={() => setSide("SELL")}
                  className={`rounded-lg py-2 text-xs font-bold transition-all ${
                    side === "SELL"
                      ? "bg-rose-500 text-white shadow-lg shadow-rose-500/25"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Sell
                </button>
              </div>
              <div className="flex items-center justify-between font-numeric text-[11px] text-slate-400">
                <span>Margin (500X)</span>
                <span className="font-semibold text-gold">Instant Fill</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
