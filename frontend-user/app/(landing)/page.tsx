import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BarChart3,
  Bitcoin,
  CandlestickChart,
  Coins,
  Globe,
  Landmark,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";
import "@/components/landing/landing.css";
import { SiteFooter, SiteHeader } from "@/components/landing/site";
import { TerminalPreview } from "@/components/landing/TerminalPreview";

export default function LandingHome() {
  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 selection:bg-emerald-400/30 selection:text-white">
      <TopMarketRibbon />
      <SiteHeader theme="dark" />
      <main>
        <Hero />
        <Markets />
        <Platform />
        <Pricing />
        <Steps />
        <Faq />
        <AppCta />
      </main>
      <SiteFooter theme="dark" />
    </div>
  );
}

/* ── Shared bits ───────────────────────────────────────────────────── */

function SectionTag({ children, centered = false }: { children: React.ReactNode; centered?: boolean }) {
  return (
    <div className={centered ? "flex justify-center" : "flex"}>
      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3.5 py-1 font-numeric text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-400">
        <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden />
        {children}
      </span>
    </div>
  );
}

const primaryBtn =
  "inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-400 px-7 py-3.5 text-sm font-bold text-[#030712] shadow-[0_12px_36px_-8px_rgba(16,185,129,0.55)] transition-all hover:scale-[1.02] hover:brightness-110";
const goldBtn =
  "inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FDE68A] via-[#F5C84C] to-[#D49B27] px-7 py-3.5 text-sm font-bold text-[#030712] shadow-[0_12px_36px_-8px_rgba(245,200,76,0.45)] transition-all hover:scale-[1.02] hover:brightness-110";
const secondaryBtn =
  "inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-emerald-400/40 hover:bg-white/[0.09]";

/* ── Top Live Market Ribbon (above header) ─────────────────────────── */

const INSTRUMENTS: { symbol: string; up: boolean }[] = [
  { symbol: "NIFTY 50", up: true },
  { symbol: "SENSEX", up: true },
  { symbol: "BANKNIFTY", up: true },
  { symbol: "RELIANCE", up: false },
  { symbol: "HDFCBANK", up: true },
  { symbol: "TCS", up: true },
  { symbol: "INFY", up: false },
  { symbol: "GOLD", up: true },
  { symbol: "SILVER", up: true },
  { symbol: "CRUDEOIL", up: false },
  { symbol: "USDINR", up: false },
  { symbol: "EURUSD", up: true },
  { symbol: "GBPUSD", up: true },
  { symbol: "BTCUSD", up: true },
  { symbol: "ETHUSD", up: true },
  { symbol: "AAPL", up: true },
  { symbol: "TSLA", up: false },
  { symbol: "NVDA", up: true },
];

function TopMarketRibbon() {
  return (
    <div className="relative overflow-hidden border-b border-white/[0.06] bg-[#02050C] py-2">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#02050C] to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#02050C] to-transparent"
      />
      <div className="mw-marquee flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {INSTRUMENTS.map(({ symbol, up }) => (
              <li
                key={symbol}
                className="flex items-center gap-2 border-r border-white/[0.06] px-5 font-numeric text-[11px] font-medium tracking-wider text-slate-300"
              >
                <span className={`text-[9px] ${up ? "text-emerald-400" : "text-rose-400"}`}>{up ? "▲" : "▼"}</span>
                <span>{symbol}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/* ── Centered Cinematic Hero + Full-Width Workstation ──────────────── */

function Hero() {
  return (
    <section className="relative overflow-hidden pb-24 pt-14 sm:pb-28 sm:pt-20">
      {/* Radial emerald + cyan + gold aurora backdrop */}
      <div
        aria-hidden
        className="qt-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_15%,black,transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-[520px] w-[1080px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.18),rgba(6,182,212,0.09)_42%,transparent_72%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Centered monumental headline block */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md">
            <span className="relative flex size-2">
              <span className="qt-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            One account · Six asset classes
          </span>

          <h1 className="mt-7 font-display text-5xl font-bold leading-[1.01] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Trade smart.{" "}
            <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-[#F5C84C] bg-clip-text text-transparent">
              Build wealth.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Indian equity, F&amp;O, commodities, forex, crypto and US stocks — on one fast terminal with up to 500X
            leverage and real-time risk controls.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Link href="/register" className={primaryBtn}>
              Open free account <ArrowRight className="size-4" />
            </Link>
            <Link href="/login" className={secondaryBtn}>
              Try the ₹50L demo
            </Link>
          </div>

          {/* Horizontal glass metrics strip */}
          <dl className="mx-auto mt-10 grid max-w-3xl grid-cols-2 divide-y divide-white/[0.08] overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.03] backdrop-blur-md sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {[
              ["500X", "intraday leverage"],
              ["50x", "delivery leverage"],
              ["₹0", "account opening"],
              ["10 min", "to start trading"],
            ].map(([value, label]) => (
              <div key={label} className="px-4 py-4 text-center">
                <dt className="font-numeric text-2xl font-bold text-white">{value}</dt>
                <dd className="mt-0.5 text-xs text-slate-400">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Full-Width 3-Pane Pro Trading Workstation */}
        <div className="mt-14">
          <TerminalPreview />
        </div>
      </div>
    </section>
  );
}

/* ── Markets — Asymmetric Bento Showcase ───────────────────────────── */

const MARKETS: {
  icon: LucideIcon;
  title: string;
  desc: string;
  tags: string;
  accent: string;
  featured?: boolean;
}[] = [
  {
    icon: TrendingUp,
    title: "Equity",
    desc: "Cash market on NSE & BSE with instant fills and clean contract notes.",
    tags: "NSE · BSE",
    accent: "from-emerald-500/20 to-teal-500/5 border-emerald-500/25 text-emerald-400",
    featured: true,
  },
  {
    icon: CandlestickChart,
    title: "Futures & Options",
    desc: "Index and stock derivatives with live option chains and margin preview.",
    tags: "NFO · BFO",
    accent: "from-cyan-500/20 to-sky-500/5 border-cyan-500/25 text-cyan-400",
    featured: true,
  },
  {
    icon: Coins,
    title: "Commodities",
    desc: "Gold, silver, crude oil and base metals, traded on MCX.",
    tags: "MCX",
    accent: "from-amber-500/20 to-yellow-500/5 border-amber-500/25 text-gold",
  },
  {
    icon: Globe,
    title: "Forex",
    desc: "INR and major currency pairs with tight, transparent spreads.",
    tags: "USDINR · EURUSD",
    accent: "from-sky-500/20 to-blue-500/5 border-sky-500/25 text-sky-400",
  },
  {
    icon: Bitcoin,
    title: "Crypto",
    desc: "Leading digital assets, traded around the clock.",
    tags: "BTC · ETH",
    accent: "from-orange-500/20 to-amber-500/5 border-orange-500/25 text-orange-400",
  },
  {
    icon: Landmark,
    title: "US Stocks",
    desc: "US-listed stocks and ETFs from the same wallet.",
    tags: "AAPL · TSLA · NVDA",
    accent: "from-violet-500/20 to-indigo-500/5 border-violet-500/25 text-violet-400",
  },
];

function Markets() {
  const topMarkets = MARKETS.slice(0, 2);
  const restMarkets = MARKETS.slice(2);

  return (
    <section id="markets" className="scroll-mt-20 border-t border-white/[0.06] py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionTag>Markets</SectionTag>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              One account. Every market that matters.
            </h2>
          </div>
          <p className="max-w-sm text-base text-slate-400">
            Move between Indian and global markets without juggling brokers, apps or wallets.
          </p>
        </div>

        {/* Row 1: Two wide flagship bento cards */}
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {topMarkets.map(({ icon: Icon, title, desc, tags, accent }) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-3xl border border-white/[0.09] bg-gradient-to-br from-[#0B1221] to-[#060A14] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/40"
            >
              <div className="flex items-start justify-between gap-4">
                <span className={`grid size-13 place-items-center rounded-2xl border bg-gradient-to-br p-3 ${accent}`}>
                  <Icon className="size-6" />
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-numeric text-xs font-medium text-slate-300">
                  {tags}
                </span>
              </div>
              <h3 className="mt-7 font-display text-2xl font-bold text-white">{title}</h3>
              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-slate-400">{desc}</p>
            </div>
          ))}
        </div>

        {/* Row 2: Four compact asset-class cards */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {restMarkets.map(({ icon: Icon, title, desc, tags, accent }) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080E1B] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/25"
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`grid size-10 place-items-center rounded-xl border bg-gradient-to-br ${accent}`}>
                  <Icon className="size-5" />
                </span>
                <span className="font-numeric text-[10px] font-semibold uppercase tracking-wider text-slate-500 group-hover:text-slate-300">
                  {tags}
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Platform — Telemetry Ribbon + 4 Vertical Feature Pillars ──────── */

const FEATURES: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Zap, title: "Instant execution", desc: "Market orders fill the moment you place them; limit and stop orders trigger automatically." },
  { icon: BarChart3, title: "Pro-grade charts", desc: "TradingView-powered charts with indicators and drawing tools on every instrument." },
  { icon: ShieldCheck, title: "Real-time risk controls", desc: "Live margin tracking, alerts and automatic stop-out keep your capital protected." },
  { icon: Wallet, title: "Fast funding", desc: "Add funds over UPI or bank transfer and withdraw straight to your bank account." },
];

const STATS = [
  ["150K+", "active traders"],
  ["1M+", "orders every month"],
  ["99.9%", "platform uptime"],
  ["24/7", "live chat support"],
];

function Platform() {
  return (
    <section
      id="platform"
      className="relative scroll-mt-20 overflow-hidden border-y border-white/[0.07] bg-[#050A14] py-24 sm:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[720px] -translate-x-1/2 rounded-full bg-emerald-500/[0.08] blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <SectionTag centered>Platform</SectionTag>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Built for traders who move fast.
          </h2>
        </div>

        {/* Full-width glowing KPI telemetry ribbon */}
        <dl className="mt-12 grid grid-cols-2 divide-y divide-white/[0.08] overflow-hidden rounded-3xl border border-emerald-500/20 bg-gradient-to-r from-[#0A1324] via-[#0C1729] to-[#0A1324] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {STATS.map(([value, label]) => (
            <div key={label} className="px-6 py-7 text-center">
              <dt className="bg-gradient-to-r from-emerald-300 to-[#F5C84C] bg-clip-text font-numeric text-3xl font-bold text-transparent sm:text-4xl">
                {value}
              </dt>
              <dd className="mt-1.5 text-xs font-medium uppercase tracking-wider text-slate-400">{label}</dd>
            </div>
          ))}
        </dl>

        {/* 4 vertical feature pillars */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#090F1E] p-6 transition-all hover:border-emerald-400/35"
            >
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
              />
              <div className="flex items-center justify-between">
                <span className="inline-flex size-10 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                  <Icon className="size-5" />
                </span>
                <span className="font-numeric text-xs font-bold text-slate-600">0{i + 1}</span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Pricing — Asymmetric Flagship Spotlight ───────────────────────── */

function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <SectionTag centered>Pricing</SectionTag>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Simple, honest pricing.
          </h2>
          <p className="mt-4 text-lg text-slate-400">No platform fees, no inactivity fees, no surprises.</p>
        </div>

        {/* Flagship full-width horizontal banner */}
        <div className="relative mt-14 overflow-hidden rounded-3xl border border-gold/40 bg-gradient-to-r from-[#111827] via-[#131C2E] to-[#0B1120] p-8 shadow-[0_24px_70px_-20px_rgba(245,200,76,0.22)] sm:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-gold/15 blur-3xl"
          />
          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 font-numeric text-xs font-semibold text-gold">
                <Sparkles className="size-3.5" /> Intraday leverage
              </span>
              <p className="mt-4 flex flex-wrap items-baseline gap-3">
                <span className="bg-gradient-to-r from-[#FDE68A] via-[#F5C84C] to-[#D49B27] bg-clip-text font-numeric text-6xl font-bold tracking-tight text-transparent">
                  500X
                </span>
                <span className="font-display text-xl font-semibold text-slate-200">&amp; 50x delivery</span>
              </p>
              <p className="mt-3 max-w-xl text-base text-slate-300">
                Up to 500X intraday leverage and 50x delivery leverage across segments.
              </p>
            </div>
            <Link href="/register" className={`${goldBtn} shrink-0 self-start lg:self-center`}>
              Open free account <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>

        {/* Companion 2-column cards */}
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#080E1B] p-8 transition-colors hover:border-emerald-400/35">
            <div>
              <p className="font-numeric text-xs font-semibold uppercase tracking-widest text-emerald-400">
                Account opening
              </p>
              <p className="mt-3 font-numeric text-5xl font-bold tracking-tight text-white">₹0</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">Free, fully digital KYC. No paperwork.</p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#080E1B] p-8 transition-colors hover:border-cyan-400/35">
            <div>
              <p className="font-numeric text-xs font-semibold uppercase tracking-widest text-cyan-400">Demo account</p>
              <p className="mt-3 flex items-baseline gap-2">
                <span className="font-numeric text-5xl font-bold tracking-tight text-white">₹50L</span>
                <span className="text-sm font-medium text-slate-400">virtual</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">Practise risk-free before you go live.</p>
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-slate-500">
          Statutory charges (STT, exchange fees, GST, stamp duty) apply as per regulations and are shown on every contract note.
        </p>
      </div>
    </section>
  );
}

/* ── Steps — Connected Horizontal Onboarding Flow ──────────────────── */

const STEPS = [
  ["Sign up", "Create your account with your mobile number and email in under a minute."],
  ["Verify", "Complete digital KYC with PAN and Aadhaar — usually done in about 10 minutes."],
  ["Fund & trade", "Add funds over UPI or bank transfer and place your first trade."],
];

function Steps() {
  return (
    <section className="border-y border-white/[0.07] bg-[#050A14] py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <SectionTag centered>Get started</SectionTag>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Live in three steps.
          </h2>
        </div>

        <div className="relative mt-16">
          {/* Glowing horizontal connector line on desktop */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-[16%] right-[16%] top-7 hidden h-px bg-gradient-to-r from-emerald-500/60 via-cyan-400/60 to-gold/60 md:block"
          />

          <ol className="grid gap-8 md:grid-cols-3">
            {STEPS.map(([title, desc], i) => (
              <li key={title} className="relative flex flex-col items-center text-center">
                <span className="relative z-10 grid size-14 place-items-center rounded-full border border-emerald-400/40 bg-[#07101E] font-numeric text-base font-bold text-emerald-400 shadow-[0_0_24px_rgba(16,185,129,0.28)]">
                  0{i + 1}
                </span>
                <div className="mt-6 w-full rounded-2xl border border-white/[0.08] bg-[#090F1E] p-6">
                  <h3 className="font-display text-xl font-semibold text-white">{title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-12 flex justify-center">
          <Link href="/register" className={primaryBtn}>
            Open free account <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── FAQ — Centered 2-Column Card Grid ─────────────────────────────── */

const FAQS = [
  ["What do I need to open an account?", "A PAN card, Aadhaar card and a bank account. The whole process is digital and usually takes under 10 minutes."],
  ["What leverage do you offer?", "We offer up to 500X intraday leverage and 50x delivery leverage across supported segments."],
  ["Can I try the platform before funding?", "Yes. Start a demo account from the login page and get ₹50,00,000 in virtual funds to practise with — no signup needed."],
  ["How do withdrawals work?", "Request a withdrawal from the Wallet section and it is sent to your registered bank account, typically within 24 hours on working days."],
  ["Is my account secure?", "Accounts are protected with encrypted connections and optional two-factor authentication, and live risk controls watch every open position."],
  ["Can I trade on mobile?", "Yes. Install the QYNTRO app from the download page for the full experience — charts, orders, positions and funds."],
];

function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <SectionTag centered>FAQ</SectionTag>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Questions, answered.
          </h2>
          <p className="mt-4 text-slate-400">
            Can&apos;t find what you need? Write to{" "}
            <a href="mailto:support@qyntro.in" className="font-semibold text-emerald-400 transition-colors hover:text-emerald-300">
              support@qyntro.in
            </a>
            .
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {FAQS.map(([q, a]) => (
            <details
              key={q}
              className="group h-fit rounded-2xl border border-white/[0.08] bg-[#080E1B] px-6 py-5 transition-colors open:border-emerald-400/35 open:bg-[#0B1324]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white [&::-webkit-details-marker]:hidden">
                <span>{q}</span>
                <span className="grid size-7 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-slate-300 transition-all group-open:rotate-45 group-open:border-emerald-400/40 group-open:text-emerald-400">
                  +
                </span>
              </summary>
              <p className="mt-3.5 text-sm leading-relaxed text-slate-400">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── App / closing CTA ─────────────────────────────────────────────── */

function AppCta() {
  return (
    <section className="px-4 pb-24 sm:px-6">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-emerald-500/25 bg-gradient-to-br from-[#0A1624] via-[#070E1A] to-[#04070F] p-8 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.95)] sm:p-12 lg:p-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-emerald-500/15 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 left-10 size-72 rounded-full bg-gold/10 blur-3xl"
        />

        <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionTag>Start today</SectionTag>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Your markets, in your pocket.
            </h2>
            <p className="mt-4 max-w-md text-base text-slate-300">
              Open an account in minutes and trade from the web or the QYNTRO app.
            </p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <Link href="/register" className={primaryBtn}>
                Open free account <ArrowRight className="size-4" />
              </Link>
              <Link href="/download" className={secondaryBtn}>
                Download the app
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#030712] p-2 shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/image1.png"
              alt="The QYNTRO app on a phone"
              className="h-64 w-full rounded-xl object-cover sm:h-72"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
