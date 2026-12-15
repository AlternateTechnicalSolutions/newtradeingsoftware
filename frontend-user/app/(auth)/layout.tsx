"use client";

import { Suspense, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Lock, ShieldCheck } from "lucide-react";
import { BrandGlyph } from "@/components/layout/BrandGlyph";
import { Wordmark } from "@/components/layout/Wordmark";
import { useBranding } from "@/lib/branding-context";
import { API_URL } from "@/lib/constants";
import { cn } from "@/lib/utils";

function BrandTile({
  logoSrc,
  alt,
  size = "lg",
}: {
  logoSrc: string | null;
  alt: string;
  size?: "sm" | "lg";
}) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const sizeCls = size === "lg" ? "size-16" : "size-10";
  const iconCls = size === "lg" ? "size-8" : "size-5";
  return (
    <div
      className={cn(
        "relative grid place-items-center overflow-hidden rounded-2xl bg-[#050810] text-foreground shadow-lg shadow-black/40 ring-1 ring-[#F5C84C]/30",
        sizeCls,
      )}
    >
      <BrandGlyph className={iconCls} />
      {logoSrc && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={logoSrc}
          alt={alt}
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgLoaded(false)}
          className={cn(
            "absolute inset-0 rounded-2xl bg-card object-contain p-1 transition-opacity",
            imgLoaded ? "opacity-100" : "opacity-0",
          )}
        />
      )}
    </div>
  );
}

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={<main className="min-h-screen w-full bg-[#03060D]" />}
    >
      <AuthLayoutInner>{children}</AuthLayoutInner>
    </Suspense>
  );
}

function AuthLayoutInner({ children }: { children: React.ReactNode }) {
  const searchParams = useSearchParams();
  const pathname = usePathname() || "";
  const { branding, showPlatformDefault } = useBranding();
  const tenantName = (branding?.brand_name ?? "").trim();
  const platformName = showPlatformDefault ? "QYNTRO" : "";
  const logoSrc = branding?.logo_url
    ? `${API_URL}${branding.logo_url}`
    : null;

  const isImpersonating = !!(
    searchParams?.get("access") && searchParams?.get("refresh")
  );

  if (isImpersonating) {
    return (
      <main className="grid min-h-screen w-full place-items-center bg-[#03060D]">
        {children}
      </main>
    );
  }

  const brandMark = (
    <Link href="/" className="inline-flex items-center gap-2.5 group">
      {logoSrc ? (
        <>
          <BrandTile logoSrc={logoSrc} alt={tenantName || "Logo"} size="sm" />
          <span className="text-lg font-bold tracking-tight text-white">
            {tenantName || platformName}
          </span>
        </>
      ) : showPlatformDefault ? (
        <Wordmark className="text-white" markClassName="size-9 rounded-lg ring-1 ring-[#F5C84C]/30" textClassName="text-xl" />
      ) : (
        <BrandTile logoSrc={null} alt="" size="sm" />
      )}
    </Link>
  );

  const isLogin = pathname === "/login";

  return (
    <main className="dark relative flex min-h-screen flex-col overflow-hidden bg-[#03060D] text-foreground">
      {/* QYNTRO obsidian atmospheric lighting: sapphire top horizon + metallic gold corner glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-8%,rgba(56,189,248,0.18),transparent_65%),radial-gradient(ellipse_55%_45%_at_15%_95%,rgba(245,200,76,0.14),transparent_60%),radial-gradient(ellipse_55%_45%_at_92%_85%,rgba(212,155,39,0.12),transparent_60%)]"
      />
      {/* Subtle precision coordinate grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(245,200,76,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(245,200,76,0.035)_1px,transparent_1px)] [background-size:52px_52px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]"
      />

      {/* Subtle golden market trendline accent */}
      <svg
        aria-hidden
        className="pointer-events-none absolute -bottom-8 right-0 h-80 w-full max-w-5xl text-[#F5C84C]/[0.08]"
        viewBox="0 0 1000 300"
        fill="none"
      >
        <path
          d="M0 245 Q 200 220 360 165 T 660 120 T 860 55 T 1000 18"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="5 6"
        />
        <path
          d="M0 265 Q 240 215 440 145 T 760 88 T 1000 28"
          stroke="currentColor"
          strokeWidth="2.5"
        />
      </svg>

      <header className="relative z-10 flex items-center justify-between px-5 py-5 sm:px-10">
        {brandMark}
        {showPlatformDefault && (
          <Link
            href="/"
            className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-slate-300 transition-all hover:border-[#F5C84C]/40 hover:text-[#F5C84C]"
          >
            &larr; Back to website
          </Link>
        )}
      </header>

      <div className="relative z-10 flex flex-1 items-center justify-center px-4 py-4 sm:py-6">
        <div
          className={cn(
            "relative w-full overflow-hidden rounded-3xl border border-[#F5C84C]/20 bg-[#070B16]/85 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.9),0_0_40px_-15px_rgba(245,200,76,0.18)] backdrop-blur-2xl",
            isLogin ? "max-w-[56rem] p-0" : pathname === "/register" ? "max-w-lg p-6 sm:p-8" : "max-w-[28rem] p-6 sm:p-8",
          )}
        >
          {/* Luminous metallic gold top hairline highlight */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5C84C]/70 to-transparent"
          />
          {children}
        </div>
      </div>

      <footer className="relative z-10 flex flex-col items-center justify-center gap-2 px-5 pb-6 text-center text-xs text-slate-400">
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#F5C84C]/90">
            <span className="size-1.5 rounded-full bg-[#F5C84C] animate-pulse" /> Global Trading Simulation
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Lock className="size-3.5 text-slate-400" /> 256-bit encrypted
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="size-3.5 text-slate-400" /> 2FA protected
          </span>
          <span>
            &copy; {new Date().getFullYear()} {tenantName || platformName}
          </span>
        </div>
        <p className="max-w-xl text-[11px] leading-relaxed text-slate-500">
          Virtual Trading Application for market training and educational purposes only. No real money involved.
        </p>
      </footer>
    </main>
  );
}
