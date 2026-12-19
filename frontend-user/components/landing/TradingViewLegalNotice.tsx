"use client";

import { BarChart3 } from "lucide-react";

/**
 * Required-style attribution: TradingView supplies embedded advanced charts / widgets
 * under their terms. Keep visible on the marketing site where charts are advertised.
 */
export default function TradingViewLegalNotice({ dark = false }: { dark?: boolean }) {
  return (
    <div
      id="tradingview-charts-notice"
      className={
        dark
          ? "mb-8 rounded-xl border border-white/10 bg-white/[0.03] p-5 scroll-mt-24"
          : "mb-8 rounded-xl border-2 border-slate-200 bg-slate-50 p-5 scroll-mt-24"
      }
    >
      <div className="flex items-start gap-3">
        <BarChart3
          size={18}
          className={dark ? "mt-0.5 shrink-0 text-gold" : "mt-0.5 shrink-0 text-[#2F4AC0]"}
          aria-hidden
        />
        <div>
          <div
            className={
              dark
                ? "mb-1.5 text-xs font-bold uppercase tracking-wide text-slate-200"
                : "mb-1.5 text-xs font-bold uppercase tracking-wide text-slate-800"
            }
          >
            Charts &amp; Widgets by TradingView
          </div>
          <p className={dark ? "mb-2 text-xs text-slate-300" : "mb-2 text-xs text-slate-700"}>
            <a
              href="https://www.tradingview.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={
                dark
                  ? "font-semibold text-gold hover:underline"
                  : "font-semibold text-[#2F4AC0] hover:underline"
              }
            >
              Stock Heatmap by TradingView
            </a>
            {" — "}
            direct link to TradingView as required for embedded widgets.
          </p>
          <p className={dark ? "text-xs leading-relaxed text-slate-400" : "text-xs leading-relaxed text-slate-600"}>
            Advanced charts, Stock Heatmap, and related market widgets on QYNTRO are{" "}
            <strong className={dark ? "text-slate-200" : undefined}>provided by TradingView</strong> and are subject to
            TradingView&apos;s terms, policies, and technical requirements. TradingView is a third-party service; QYNTRO
            is not responsible for TradingView&apos;s data, availability, or chart behaviour. Use of these charts and
            widgets constitutes acceptance of TradingView&apos;s applicable terms.
          </p>
          <p
            className={
              dark
                ? "mt-2 text-[11px] leading-relaxed text-slate-500"
                : "mt-2 text-[11px] leading-relaxed text-slate-500"
            }
          >
            Learn more:{" "}
            <a
              href="https://www.tradingview.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={dark ? "font-medium text-gold/90 hover:underline" : "font-medium text-[#2F4AC0] hover:underline"}
            >
              TradingView.com
            </a>
            {" · "}
            <a
              href="https://www.tradingview.com/policies/"
              target="_blank"
              rel="noopener noreferrer"
              className={dark ? "font-medium text-gold/90 hover:underline" : "font-medium text-[#2F4AC0] hover:underline"}
            >
              Policies &amp; terms
            </a>
            {" · "}
            <a
              href="https://www.tradingview.com/widget/"
              target="_blank"
              rel="noopener noreferrer"
              className={dark ? "font-medium text-gold/90 hover:underline" : "font-medium text-[#2F4AC0] hover:underline"}
            >
              Widgets
            </a>
            . TradingView and related marks are trademarks of their respective owners.
          </p>
        </div>
      </div>
    </div>
  );
}
