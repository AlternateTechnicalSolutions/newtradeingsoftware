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
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";
import "@/components/landing/landing.css";
import { SiteFooter, SiteHeader } from "@/components/landing/site";
import { TerminalPreview } from "@/components/landing/TerminalPreview";

export default function LandingHome() {
  return (
    <div className="min-h-screen bg-[#060911] text-slate-100 selection:bg-gold/30 selection:text-white">
      <SiteHeader theme="dark" />
      <main>
        <Hero />
        <Ticker />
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

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 font-numeric text-xs font-semibold uppercase tracking-[0.2em] text-gold">
      <span className="h-px w-5 bg-gradient-to-r from-gold to-transparent" aria-hidden />
      {children}
    </p>
  );
}

const primaryBtn =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F5C84C] via-[#D49B27] to-[#B87D14] px-6 py-3.5 text-sm font-bold text-[#060911] shadow-[0_10px_30px_-8px_rgba(212,155,39,0.55)] transition-all hover:brightness-110";
const secondaryBtn =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-gold/40 hover:bg-white/[0.08]";

/* ── Hero ──────────────────────────────────────────────────────────── */

function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Trading desk coordinate grid & ambient lighting */}
      <div
        aria-hidden
        className="qt-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_20%,black,transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,155,39,0.16),rgba(16,185,129,0.06)_45%,transparent_72%)] blur-2xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pb-24 pt-12 sm:px-6 lg:grid-cols-[1.02fr_1.08fr] lg:gap-12 lg:pb-28 lg:pt-20">
        <div>
          <span className="inline-flex items-center gap-2.5 rounded-full border border-gold/25 bg-gold/[0.08] px-3.5 py-1.5 text-xs font-medium text-gold shadow-sm backdrop-blur-md">
            <span className="relative flex size-2">
              <span className="qt-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            One account · Six asset classes
          </span>

          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
            Trade smart.
            <br />
            Build{" "}
            <span className="bg-gradient-to-r from-[#FDE68A] via-[#F5C84C] to-[#D49B27] bg-clip-text text-transparent">
              wealth
            </span>
            <span className="text-gold">.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
            Indian equity, F&amp;O, commodities, forex, crypto and US stocks — on one fast terminal with up to 500X
            leverage and real-time risk controls.
          </p>

          <div className="mt-9 flex flex-wrap gap-3.5">
            <Link href="/register" className={primaryBtn}>
              Open free account <ArrowRight className="size-4" />
            </Link>
            <Link href="/login" className={secondaryBtn}>
              Try the ₹50L demo
            </Link>
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ["500X", "intraday leverage"],
              ["50x", "delivery leverage"],
              ["₹0", "account opening"],
              ["10 min", "to start trading"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-3 backdrop-blur-sm transition-colors hover:border-gold/30"
              >
                <dt className="font-numeric text-xl font-bold text-white sm:text-2xl">{value}</dt>
                <dd className="mt-0.5 text-[11px] leading-snug text-slate-400">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <TerminalPreview />
      </div>
    </section>
  );
}

/* ── Instrument ticker ─────────────────────────────────────────────── */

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

function Ticker() {
  return (
    <div className="relative overflow-hidden border-y border-white/[0.08] bg-[#090E1A] py-3.5">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#090E1A] to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#090E1A] to-transparent"
      />
      <div className="mw-marquee flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {INSTRUMENTS.map(({ symbol, up }) => (
              <li
                key={symbol}
                className="flex items-center gap-2.5 border-r border-white/[0.06] px-6 font-numeric text-xs font-medium tracking-wide text-slate-300"
              >
                <span className={`size-1.5 rounded-full ${up ? "bg-emerald-400" : "bg-rose-400"}`} />
                {symbol}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/* ── Markets ───────────────────────────────────────────────────────── */

const MARKETS: { icon: LucideIcon; title: string; desc: string; tags: string }[] = [
  { icon: TrendingUp, title: "Equity", desc: "Cash market on NSE & BSE with instant fills and clean contract notes.", tags: "NSE · BSE" },
  { icon: CandlestickChart, title: "Futures & Options", desc: "Index and stock derivatives with live option chains and margin preview.", tags: "NFO · BFO" },
  { icon: Coins, title: "Commodities", desc: "Gold, silver, crude oil and base metals, traded on MCX.", tags: "MCX" },
  { icon: Globe, title: "Forex", desc: "INR and major currency pairs with tight, transparent spreads.", tags: "USDINR · EURUSD" },
  { icon: Bitcoin, title: "Crypto", desc: "Leading digital assets, traded around the clock.", tags: "BTC · ETH" },
  { icon: Landmark, title: "US Stocks", desc: "US-listed stocks and ETFs from the same wallet.", tags: "AAPL · TSLA · NVDA" },
];

function Markets() {
  return (
    <section id="markets" className="scroll-mt-16 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <Eyebrow>Markets</Eyebrow>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            One account. Every market that matters.
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            Move between Indian and global markets without juggling brokers, apps or wallets.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MARKETS.map(({ icon: Icon, title, desc, tags }) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B101D] p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:bg-[#0E1526]"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
              />
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl border border-gold/25 bg-gold/10 text-gold transition-colors group-hover:bg-gold group-hover:text-[#060911]">
                  <Icon className="size-5" />
                </span>
                <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-numeric text-[11px] text-slate-400 group-hover:border-gold/25 group-hover:text-gold">
                  {tags}
                </span>
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-white">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Platform ──────────────────────────────────────────────────────── */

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
      className="relative scroll-mt-16 overflow-hidden border-y border-white/[0.08] bg-[#080D18] py-24 sm:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-gold/[0.07] blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:items-center">
        <div>
          <Eyebrow>Platform</Eyebrow>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Built for traders who move fast.
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 transition-colors hover:border-white/15 hover:bg-white/[0.04]"
              >
                <span className="inline-flex size-10 items-center justify-center rounded-xl border border-gold/25 bg-gold/10 text-gold">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-4">
          {STATS.map(([value, label]) => (
            <div
              key={label}
              className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-b from-[#0E1629] to-[#090F1E] p-6 shadow-xl"
            >
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
              />
              <dt className="bg-gradient-to-r from-white to-slate-300 bg-clip-text font-numeric text-3xl font-bold text-transparent sm:text-4xl">
                {value}
              </dt>
              <dd className="mt-2 text-sm text-slate-400">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ── Pricing ───────────────────────────────────────────────────────── */

const PLANS = [
  { label: "Account opening", price: "₹0", note: "Free, fully digital KYC. No paperwork.", featured: false },
  {
    label: "Intraday leverage",
    price: "500X",
    unit: "& 50x delivery",
    note: "Up to 500X intraday leverage and 50x delivery leverage across segments.",
    featured: true,
  },
  { label: "Demo account", price: "₹50L", unit: "virtual", note: "Practise risk-free before you go live.", featured: false },
];

function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-16 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Pricing</Eyebrow>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Simple, honest pricing.
          </h2>
          <p className="mt-4 text-lg text-slate-400">No platform fees, no inactivity fees, no surprises.</p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PLANS.map((p) => (
            <div
              key={p.label}
              className={
                p.featured
                  ? "relative overflow-hidden rounded-2xl border border-gold/50 bg-gradient-to-b from-[#171B2B] via-[#111524] to-[#0A0E1A] p-8 text-white shadow-[0_20px_60px_-15px_rgba(212,155,39,0.28)]"
                  : "rounded-2xl border border-white/[0.08] bg-[#0B101D] p-8 text-white transition-colors hover:border-white/20"
              }
            >
              {p.featured && (
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#B87D14] via-[#F5C84C] to-[#B87D14]"
                />
              )}
              <p className={`text-sm font-medium ${p.featured ? "text-gold" : "text-slate-400"}`}>{p.label}</p>
              <p className="mt-4 flex items-baseline gap-2">
                <span
                  className={`font-numeric text-5xl font-bold tracking-tight ${
                    p.featured
                      ? "bg-gradient-to-r from-[#FDE68A] via-[#F5C84C] to-[#D49B27] bg-clip-text text-transparent"
                      : "text-white"
                  }`}
                >
                  {p.price}
                </span>
                {p.unit && <span className={`text-sm ${p.featured ? "text-slate-300" : "text-slate-400"}`}>{p.unit}</span>}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">{p.note}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-slate-500">
          Statutory charges (STT, exchange fees, GST, stamp duty) apply as per regulations and are shown on every contract note.
        </p>
      </div>
    </section>
  );
}

/* ── Steps ─────────────────────────────────────────────────────────── */

const STEPS = [
  ["Sign up", "Create your account with your mobile number and email in under a minute."],
  ["Verify", "Complete digital KYC with PAN and Aadhaar — usually done in about 10 minutes."],
  ["Fund & trade", "Add funds over UPI or bank transfer and place your first trade."],
];

function Steps() {
  return (
    <section className="border-y border-white/[0.08] bg-[#080D18] py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Get started</Eyebrow>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Live in three steps.
            </h2>
          </div>
          <Link href="/register" className={`${primaryBtn} self-start md:self-auto`}>
            Open free account <ArrowRight className="size-4" />
          </Link>
        </div>

        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map(([title, desc], i) => (
            <li
              key={title}
              className="relative rounded-2xl border border-white/[0.08] bg-[#0C1222] p-7 transition-colors hover:border-gold/35"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex size-10 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 font-numeric text-sm font-bold text-gold">
                  0{i + 1}
                </span>
                <span className="h-px flex-1 ml-4 bg-gradient-to-r from-white/15 to-transparent" aria-hidden />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-white">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── FAQ ───────────────────────────────────────────────────────────── */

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
    <section id="faq" className="scroll-mt-16 py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-white">Questions, answered.</h2>
          <p className="mt-4 text-slate-400">
            Can&apos;t find what you need? Write to{" "}
            <a href="mailto:support@qyntro.in" className="font-semibold text-gold transition-colors hover:text-brand-300">
              support@qyntro.in
            </a>
            .
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map(([q, a]) => (
            <details
              key={q}
              className="group rounded-xl border border-white/[0.08] bg-[#0B101D] px-5 py-4 transition-colors open:border-gold/35 open:bg-[#0E1526]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-medium text-white [&::-webkit-details-marker]:hidden">
                {q}
                <span className="grid size-7 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-slate-300 transition-all group-open:rotate-45 group-open:border-gold/40 group-open:text-gold">
                  +
                </span>
              </summary>
              <p className="mt-3 pr-10 text-sm leading-relaxed text-slate-400">{a}</p>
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
      <div className="relative mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-br from-[#0F172A] via-[#0B101D] to-[#060911] text-white shadow-[0_30px_90px_-20px_rgba(0,0,0,0.9)] lg:grid-cols-2">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-gold/15 blur-3xl"
        />
        <div className="relative p-10 sm:p-14">
          <Eyebrow>Start today</Eyebrow>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Your markets, in your pocket.
          </h2>
          <p className="mt-4 max-w-md text-slate-300">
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
        <div className="relative">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-24 bg-gradient-to-r from-[#0B101D] to-transparent lg:block"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/image1.png" alt="The QYNTRO app on a phone" className="h-72 w-full object-cover lg:h-full" />
        </div>
      </div>
    </section>
  );
}
