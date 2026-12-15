"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import {
  Activity,
  ArrowRight,
  Eye,
  EyeOff,
  Globe2,
  GraduationCap,
  Loader2,
  Lock,
  ShieldCheck,
  User,
  Wrench,
  Zap,
} from "lucide-react";
import { useBranding } from "@/lib/branding-context";
import { useAuthStore } from "@/stores/authStore";
import { ApiError, AuthAPI, ProfileAPI, setTokens } from "@/lib/api";
import { API_URL, STORAGE_KEYS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { InstallPwaButton } from "@/components/common/InstallPwaButton";
import { cn } from "@/lib/utils";
import { FIELD, GOLD_BTN } from "../styles";

const schema = z.object({
  identifier: z.string().min(3, "Enter your user ID or mobile no."),
  password: z.string().min(6, "Minimum 6 characters"),
  two_fa_code: z.string().optional(),
});
type FormValues = z.infer<typeof schema>;

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginSplash subtitle="Loading…" />}>
      <LoginPageInner />
    </Suspense>
  );
}

function LoginSplash({ subtitle }: { subtitle: string }) {
  return (
    <div className="flex min-h-[340px] flex-col items-center justify-center gap-3 p-8 text-center">
      <div className="grid size-12 place-items-center rounded-2xl bg-[#F5C84C]/10 ring-1 ring-[#F5C84C]/30">
        <Loader2 className="size-5 animate-spin text-[#F5C84C]" />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium text-white">Signing you in…</p>
        <p className="text-xs text-slate-400">{subtitle}</p>
      </div>
    </div>
  );
}

function LoginPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { branding } = useBranding();
  const customLogoSrc = branding?.logo_url ? `${API_URL}${branding.logo_url}` : null;
  const brandTitle = (branding?.brand_name ?? "").trim() || "QYNTRO";

  const login = useAuthStore((s) => s.login);
  const setUser = useAuthStore((s) => s.setUser);
  const hydrated = useAuthStore((s) => s.hydrated);
  const currentUser = useAuthStore((s) => s.user);
  const setSession = useAuthStore((s) => s.setSession);
  const [showPwd, setShowPwd] = useState(false);
  const [needs2fa, setNeeds2fa] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);
  const [maintenanceMsg, setMaintenanceMsg] = useState<string | null>(null);

  useEffect(() => {
    if (searchParams?.get("maintenance") === "1") {
      setMaintenanceMsg(
        "The platform is under maintenance. Please try again later.",
      );
    }
  }, [searchParams]);

  const urlRef = (searchParams?.get("ref") || "").trim().toUpperCase();
  useEffect(() => {
    if (typeof window !== "undefined" && urlRef) {
      window.localStorage.setItem(STORAGE_KEYS.referralCode, urlRef);
    }
  }, [urlRef]);

  useEffect(() => {
    if (!hydrated || !currentUser) return;
    const hasRefresh =
      typeof window !== "undefined" &&
      !!window.localStorage.getItem(STORAGE_KEYS.refreshToken);
    if (hasRefresh) {
      router.replace("/dashboard");
    } else {
      try {
        window.localStorage.removeItem("nb.auth");
      } catch {
        /* ignore */
      }
      setUser(null);
    }
  }, [hydrated, currentUser, router, setUser]);

  const impAccess = searchParams?.get("access");
  const impRefresh = searchParams?.get("refresh");
  const isImpersonating = !!(impAccess && impRefresh);
  const [impersonationFailed, setImpersonationFailed] = useState(false);

  useEffect(() => {
    if (!isImpersonating || !impAccess || !impRefresh) return;
    setTokens(impAccess, impRefresh);
    router.prefetch("/dashboard");
    ProfileAPI.me()
      .then((u: any) => {
        setUser(u as any);
        router.replace("/dashboard");
      })
      .catch(() => {
        toast.error("Impersonation token rejected");
        setImpersonationFailed(true);
      });
  }, [isImpersonating, impAccess, impRefresh, router, setUser]);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { identifier: "", password: "", two_fa_code: "" },
  });

  async function handleDemoLogin() {
    setDemoLoading(true);
    try {
      const pair = await AuthAPI.demoLogin();
      setSession(pair as any);
      toast.success("Demo account ready — ₹50,00,000 virtual balance");
      router.push("/dashboard");
    } catch {
      toast.error("Could not start demo. Please try again.");
    } finally {
      setDemoLoading(false);
    }
  }

  async function onSubmit(values: FormValues) {
    try {
      await login(values.identifier, values.password, values.two_fa_code || undefined);
      toast.success("Welcome back");
      router.push("/dashboard");
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.code === "TWO_FA_REQUIRED") {
          setNeeds2fa(true);
          toast.info("Enter your 2FA code to continue");
          return;
        }
        if (err.code === "MAINTENANCE_MODE") {
          setMaintenanceMsg(err.message);
          return;
        }
        toast.error(err.message);
      } else {
        toast.error("Login failed. Please try again.");
      }
    }
  }

  if (isImpersonating && !impersonationFailed) {
    return <LoginSplash subtitle="Redirecting to your dashboard" />;
  }

  if (!hydrated) {
    return <LoginSplash subtitle="Restoring your session…" />;
  }

  if (currentUser) {
    return <LoginSplash subtitle="Redirecting to your dashboard" />;
  }

  return (
    <div className="grid lg:grid-cols-12">
      {maintenanceMsg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setMaintenanceMsg(null)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-[#F5C84C]/25 bg-[#0A0F1D] p-6 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-3 grid size-12 place-items-center rounded-full bg-amber-500/15 text-[#F5C84C]">
              <Wrench className="size-6" />
            </div>
            <h3 className="text-lg font-semibold text-white">Under maintenance</h3>
            <p className="mt-1.5 text-sm text-slate-400">{maintenanceMsg}</p>
            <Button className={cn(GOLD_BTN, "mt-5 h-11")} onClick={() => setMaintenanceMsg(null)}>
              OK
            </Button>
          </div>
        </div>
      )}

      {/* ── Left Brand Showcase Panel (Desktop) ─────────────────────── */}
      <div className="relative hidden flex-col justify-between overflow-hidden border-r border-white/[0.08] bg-[#04070F] p-8 lg:col-span-5 lg:flex">
        {/* Sapphire + gold ambient halo behind the QYNTRO logo */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_26%,rgba(56,189,248,0.16),transparent_52%),radial-gradient(circle_at_50%_46%,rgba(245,200,76,0.14),transparent_58%)]"
        />

        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C84C]/30 bg-[#F5C84C]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5C84C]">
            <span className="size-1.5 rounded-full bg-[#F5C84C] animate-pulse" />
            Next-Gen Trading Desk
          </div>

          {/* Full QYNTRO Brand Logo */}
          <div className="relative mt-6 w-full max-w-[260px]">
            {customLogoSrc ? (
              <div className="mx-auto size-28 rounded-2xl border border-[#F5C84C]/30 bg-[#070B16] p-2 shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={customLogoSrc}
                  alt={brandTitle}
                  className="size-full rounded-xl object-contain"
                />
              </div>
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src="/qyntro-logo.png"
                alt="QYNTRO"
                className="w-full rounded-2xl object-contain drop-shadow-[0_12px_32px_rgba(245,200,76,0.22)]"
              />
            )}
          </div>

          <h2 className="mt-5 font-display text-xl font-bold tracking-tight text-white">
            Global Markets.{" "}
            <span className="bg-gradient-to-r from-[#FFE484] via-[#F5C84C] to-[#D49B27] bg-clip-text text-transparent">
              Precision Execution.
            </span>
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            Trade NSE/BSE Equities, F&amp;O, MCX Commodities, Global Forex, and Crypto from one unified obsidian terminal.
          </p>

          {/* Feature highlights */}
          <div className="mt-6 grid w-full grid-cols-1 gap-2.5 text-left">
            <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5">
              <div className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#F5C84C]/15 text-[#F5C84C]">
                <Globe2 className="size-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white">Multi-Segment Access</p>
                <p className="text-[11px] text-slate-400">Indian F&amp;O, MCX, Forex &amp; Crypto</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5">
              <div className="grid size-8 shrink-0 place-items-center rounded-lg bg-sky-400/15 text-sky-300">
                <Activity className="size-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white">Real-Time Tick Engine</p>
                <p className="text-[11px] text-slate-400">Live charts, option chains &amp; instant fills</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5">
              <div className="grid size-8 shrink-0 place-items-center rounded-lg bg-emerald-400/15 text-emerald-400">
                <ShieldCheck className="size-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white">Institutional Security</p>
                <p className="text-[11px] text-slate-400">2FA protection &amp; encrypted sessions</p>
              </div>
            </div>
          </div>
        </div>

        {/* Educational notice cleanly anchored in left panel on desktop */}
        <div className="relative z-10 mt-6 rounded-2xl border border-[#F5C84C]/20 bg-[#0A1020]/90 p-3.5 text-left">
          <div className="flex items-start gap-2.5">
            <div className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg bg-[#F5C84C]/15 text-[#F5C84C]">
              <GraduationCap className="size-3.5" />
            </div>
            <div className="min-w-0 space-y-0.5">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#F5C84C]">
                  Training &amp; Simulation
                </span>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-semibold text-emerald-300">
                  Zero Risk
                </span>
              </div>
              <p className="text-[11px] leading-snug text-slate-300">
                No real money involved. Virtual trading environment for market learning and strategy practice.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Right Sign-in Form Panel ────────────────────────────────── */}
      <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-10">
        {/* Mobile Brand Header (hidden on lg where left showcase displays full logo) */}
        <div className="mb-5 flex flex-col items-center text-center lg:hidden">
          <Link href="/" className="block w-full max-w-[210px]">
            {customLogoSrc ? (
              <div className="mx-auto size-20 rounded-2xl border border-[#F5C84C]/35 bg-[#04070F] p-1.5 shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={customLogoSrc} alt={brandTitle} className="size-full rounded-xl object-contain" />
              </div>
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src="/qyntro-logo.png"
                alt="QYNTRO"
                className="w-full rounded-xl object-contain drop-shadow-[0_10px_24px_rgba(245,200,76,0.2)]"
              />
            )}
          </Link>
        </div>

        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C84C]/25 bg-[#F5C84C]/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#F5C84C]">
            <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>CLIENT TRADING TERMINAL</span>
          </div>

          <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Welcome back
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            Sign in with your user ID or registered mobile number to access {brandTitle}
          </p>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="identifier" className="text-xs font-medium text-slate-300">
              User ID or mobile number
            </Label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
              <Input
                id="identifier"
                placeholder="e.g. QYN1001 or 9876543210"
                autoComplete="username"
                className={cn(FIELD, "pl-10")}
                {...form.register("identifier")}
              />
            </div>
            {form.formState.errors.identifier && (
              <p className="text-xs text-destructive">{form.formState.errors.identifier.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="password" className="text-xs font-medium text-slate-300">
                Password
              </Label>
              <Link
                href="/forgot-password"
                className="text-xs font-medium text-[#F5C84C]/90 transition-colors hover:text-[#FFE484]"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
              <Input
                id="password"
                type={showPwd ? "text" : "password"}
                placeholder="••••••••"
                autoComplete="current-password"
                className={cn(FIELD, "pl-10 pr-11")}
                {...form.register("password")}
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 flex items-center px-3.5 text-slate-400 transition-colors hover:text-[#F5C84C]"
                onClick={() => setShowPwd((v) => !v)}
                aria-label={showPwd ? "Hide password" : "Show password"}
              >
                {showPwd ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            {form.formState.errors.password && (
              <p className="text-xs text-destructive">{form.formState.errors.password.message}</p>
            )}
          </div>

          {needs2fa && (
            <div className="space-y-1.5">
              <Label htmlFor="two_fa_code" className="text-xs font-medium text-slate-300">
                2FA verification code
              </Label>
              <Input
                id="two_fa_code"
                inputMode="numeric"
                maxLength={6}
                placeholder="123456"
                autoComplete="one-time-code"
                className={cn(FIELD, "text-center font-mono tracking-[0.35em]")}
                {...form.register("two_fa_code")}
              />
            </div>
          )}

          <Button type="submit" className={cn(GOLD_BTN, "mt-2")} loading={form.formState.isSubmitting}>
            Sign in to Terminal {!form.formState.isSubmitting && <ArrowRight className="ml-1.5 size-4" />}
          </Button>
        </form>

        <div className="my-5 flex items-center gap-3 text-[11px] uppercase tracking-widest text-slate-500">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/10" />
          or practice instantly
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/10" />
        </div>

        <Button
          type="button"
          variant="outline"
          className="group h-12 w-full rounded-xl border border-white/15 bg-white/[0.03] text-sm font-medium text-white transition-all hover:border-[#F5C84C]/45 hover:bg-[#F5C84C]/[0.07]"
          onClick={handleDemoLogin}
          loading={demoLoading}
        >
          {!demoLoading && <Zap className="mr-2 size-4 text-[#F5C84C] transition-transform group-hover:scale-110" />}
          <span>
            Try demo — <span className="font-bold text-[#F5C84C]">₹50,00,000</span> virtual funds
          </span>
        </Button>

        {/* Mobile Educational Notice */}
        <div className="mt-5 rounded-2xl border border-[#F5C84C]/20 bg-[#0A1020]/80 p-3.5 text-left lg:hidden">
          <div className="flex items-start gap-2.5">
            <div className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg bg-[#F5C84C]/15 text-[#F5C84C]">
              <GraduationCap className="size-3.5" />
            </div>
            <div className="min-w-0 space-y-0.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#F5C84C]">
                Educational &amp; Training Notice · Zero Risk
              </span>
              <p className="text-[11px] leading-snug text-slate-300">
                No real money involved. Virtual trading application for market training purposes only.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-slate-400">
          New to {brandTitle}?{" "}
          <Link
            href={urlRef ? `/register?ref=${encodeURIComponent(urlRef)}` : "/register"}
            className="font-semibold text-[#F5C84C] transition-colors hover:text-[#FFE484] hover:underline"
          >
            Open an account
          </Link>
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
          <InstallPwaButton variant="compact" />
          <TelegramLink />
        </div>
      </div>
    </div>
  );
}

function TelegramLink() {
  const { branding } = useBranding();
  const link = (branding?.telegram_link ?? "").trim();
  if (!link || !/^https?:\/\//i.test(link)) return null;
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="text-xs font-medium text-slate-400 hover:text-[#F5C84C]"
    >
      Join us on Telegram
    </a>
  );
}
