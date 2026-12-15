"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import {
  Activity,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Sliders,
} from "lucide-react";
import { useAdminAuthStore } from "@/stores/authStore";
import { ApiError } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { InstallPWAButton } from "@/components/pwa/InstallPWAButton";

const schema = z.object({
  identifier: z.string().min(3, "Enter your admin email or user code"),
  password: z.string().min(6, "Minimum 6 characters"),
});
type FormValues = z.infer<typeof schema>;

export default function AdminLoginPage() {
  const router = useRouter();
  const login = useAdminAuthStore((s) => s.login);
  const [showPwd, setShowPwd] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { identifier: "", password: "" },
  });

  async function onSubmit(values: FormValues) {
    try {
      await login(values.identifier, values.password);
      toast.success("Authenticated");
      router.push("/dashboard");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Login failed");
    }
  }

  return (
    <main className="dark relative flex min-h-screen items-center justify-center overflow-hidden bg-[#03060D] p-4 text-foreground sm:p-6">
      {/* QYNTRO obsidian atmospheric lighting: sapphire top horizon + metallic gold corner glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-8%,rgba(56,189,248,0.18),transparent_65%),radial-gradient(ellipse_55%_45%_at_12%_95%,rgba(245,200,76,0.14),transparent_60%),radial-gradient(ellipse_55%_45%_at_92%_85%,rgba(212,155,39,0.12),transparent_60%)]"
      />
      {/* Subtle precision grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(245,200,76,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(245,200,76,0.035)_1px,transparent_1px)] [background-size:52px_52px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]"
      />

      {/* Decorative metallic gold market trendline */}
      <svg
        aria-hidden
        className="pointer-events-none absolute -bottom-10 right-0 h-80 w-full max-w-5xl text-[#F5C84C]/[0.08]"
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

      <div className="relative z-10 grid w-full max-w-[54rem] overflow-hidden rounded-3xl border border-[#F5C84C]/20 bg-[#070B16]/85 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.9),0_0_40px_-15px_rgba(245,200,76,0.18)] backdrop-blur-2xl lg:grid-cols-12">
        {/* Luminous metallic gold top hairline highlight */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5C84C]/70 to-transparent"
        />

        {/* ── Left Executive Brand Panel (Desktop) ──────────────────── */}
        <div className="relative hidden flex-col justify-between overflow-hidden border-r border-white/[0.08] bg-[#04070F] p-8 lg:col-span-5 lg:flex">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_26%,rgba(56,189,248,0.16),transparent_52%),radial-gradient(circle_at_50%_46%,rgba(245,200,76,0.14),transparent_58%)]"
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C84C]/30 bg-[#F5C84C]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5C84C]">
              <ShieldCheck className="size-3" />
              Command Center
            </div>

            <div className="relative mt-6 w-full max-w-[250px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/qyntro-logo.png"
                alt="QYNTRO"
                className="w-full rounded-2xl object-contain drop-shadow-[0_12px_32px_rgba(245,200,76,0.22)]"
              />
            </div>

            <h2 className="mt-5 text-xl font-bold tracking-tight text-white">
              QYNTRO{" "}
              <span className="bg-gradient-to-r from-[#FFE484] via-[#F5C84C] to-[#D49B27] bg-clip-text text-transparent">
                Admin Desk
              </span>
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              Centralized control for risk enforcement, broker hierarchy, live positions, and multi-segment configuration.
            </p>

            <div className="mt-6 grid w-full grid-cols-1 gap-2.5 text-left">
              <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5">
                <div className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#F5C84C]/15 text-[#F5C84C]">
                  <Activity className="size-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white">Real-Time Risk Engine</p>
                  <p className="text-[11px] text-slate-400">Live MTM, margin-call &amp; stop-out alerts</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5">
                <div className="grid size-8 shrink-0 place-items-center rounded-lg bg-sky-400/15 text-sky-300">
                  <Sliders className="size-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white">Segment &amp; Broker Control</p>
                  <p className="text-[11px] text-slate-400">Granular brokerage, leverage &amp; P&amp;L sharing</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5">
                <div className="grid size-8 shrink-0 place-items-center rounded-lg bg-emerald-400/15 text-emerald-400">
                  <Lock className="size-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white">Audited &amp; Encrypted</p>
                  <p className="text-[11px] text-slate-400">IP allow-list, API key &amp; full audit trails</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-6 border-t border-white/[0.07] pt-4 text-center text-[11px] text-slate-500">
            &copy; {new Date().getFullYear()} QYNTRO &middot; Authorized Operators Only
          </div>
        </div>

        {/* ── Right Admin Sign-in Form Panel ────────────────────────── */}
        <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-10">
          {/* Mobile Brand Header */}
          <div className="mb-5 flex flex-col items-center text-center lg:hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/qyntro-logo.png"
              alt="QYNTRO"
              className="w-full max-w-[200px] rounded-xl object-contain drop-shadow-[0_10px_24px_rgba(245,200,76,0.2)]"
            />
          </div>

          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C84C]/30 bg-[#F5C84C]/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#F5C84C]">
              <ShieldCheck className="size-3.5" />
              <span>RESTRICTED ACCESS · ADMIN DESK</span>
            </div>

            <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              QYNTRO Admin
            </h1>
            <p className="mt-1 text-xs text-slate-400">
              Sign in with your administrator email or user code
            </p>
          </div>

          <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="identifier" className="text-xs font-medium text-slate-300">
                Admin email or user code
              </Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
                <Input
                  id="identifier"
                  placeholder="admin@qyntro.in or ADM01"
                  autoComplete="username"
                  className="h-12 rounded-xl border-white/10 bg-[#0A1020]/80 pl-10 text-white placeholder:text-slate-500 transition-colors hover:border-white/20 focus-visible:border-[#F5C84C]/60 focus-visible:ring-2 focus-visible:ring-[#F5C84C]/30 focus-visible:ring-offset-0"
                  {...form.register("identifier")}
                />
              </div>
              {form.formState.errors.identifier && (
                <p className="text-xs text-destructive">{form.formState.errors.identifier.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-xs font-medium text-slate-300">
                Password
              </Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
                <Input
                  id="password"
                  type={showPwd ? "text" : "password"}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className="h-12 rounded-xl border-white/10 bg-[#0A1020]/80 pl-10 pr-11 text-white placeholder:text-slate-500 transition-colors hover:border-white/20 focus-visible:border-[#F5C84C]/60 focus-visible:ring-2 focus-visible:ring-[#F5C84C]/30 focus-visible:ring-offset-0"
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

            <Button
              type="submit"
              className="mt-2 h-12 w-full rounded-xl bg-gradient-to-r from-[#F9DA74] via-[#EAB634] to-[#C88D16] font-bold text-[#050810] shadow-[0_8px_28px_-6px_rgba(245,200,76,0.45)] transition-all hover:brightness-110 active:scale-[0.99]"
              loading={form.formState.isSubmitting}
            >
              Sign in to Admin Desk {!form.formState.isSubmitting && <ArrowRight className="ml-1.5 size-4" />}
            </Button>

            <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3 text-center">
              <p className="text-[11px] leading-relaxed text-slate-400">
                Encrypted terminal. IP allow-listing and activity audit logs are enforced server-side.
              </p>
            </div>
          </form>

          {/* Install web app prompt */}
          <div className="mt-5 space-y-2 border-t border-white/10 pt-4">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-xs font-semibold text-white">Install QYNTRO Admin app</div>
                <p className="text-[11px] leading-snug text-slate-400">
                  One-tap home-screen launcher. Stays signed in like a native app.
                </p>
              </div>
            </div>
            <InstallPWAButton />
          </div>
        </div>
      </div>
    </main>
  );
}
