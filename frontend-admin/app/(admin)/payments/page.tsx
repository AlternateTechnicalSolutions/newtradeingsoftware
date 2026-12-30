"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PageHeader } from "@/components/common/PageHeader";
import { DepositsPanel } from "@/components/admin/payments/DepositsPanel";
import { WithdrawalsPanel } from "@/components/admin/payments/WithdrawalsPanel";
import { BankAccountsPanel } from "@/components/admin/payments/BankAccountsPanel";
import { WdRulesPanel } from "@/components/admin/payments/WdRulesPanel";
import { RejectedPanel } from "@/components/admin/payments/RejectedPanel";
import { HistoryPanel } from "@/components/admin/payments/HistoryPanel";
import { SettlementRequestsPanel } from "@/components/admin/payments/SettlementRequestsPanel";
import { cn } from "@/lib/utils";
import { useAdminAuthStore } from "@/stores/authStore";
import { canSee, type PermissionKey } from "@/lib/permissions";

type Tab = "deposits" | "withdrawals" | "banks" | "rules" | "settlements" | "history" | "rejected";

type TabDef = {
  id: Tab;
  label: string;
  description: string;
  // When set, the tab is hidden unless `canSee(admin, perm)` returns true.
  perm?: PermissionKey;
};

const TABS: TabDef[] = [
  {
    id: "deposits",
    label: "Deposits",
    description: "Client deposit requests with UTR & payment screenshots. Approve to credit the client's wallet.",
    perm: "deposits",
  },
  {
    id: "withdrawals",
    label: "Withdrawals",
    description: "Client withdrawal requests with destination bank/UPI details. Approve once paid out.",
    perm: "withdrawals",
  },
  {
    id: "banks",
    label: "Bank Accounts & QR",
    description: "Upload your bank details and payment QR code so your clients can deposit directly to you.",
    perm: "banks",
  },
  {
    id: "rules",
    label: "Rules",
    description: "Configure minimum/maximum amounts, daily limits, and allowed time windows for deposits and withdrawals.",
    perm: "deposits",
  },
  {
    id: "settlements",
    label: "Settlement Requests",
    description: "Pending settlements from auto-OFF users awaiting admin approval. Approve floors the balance to ₹0 and books the shortfall.",
    perm: "deposits",
  },
  {
    id: "history",
    label: "History",
    description: "Every past deposit and withdrawal request across all users — filterable by type, status, user or UTR.",
  },
  {
    id: "rejected",
    label: "Rejected",
    description: "Read-only history of all rejected deposits and withdrawals with the reason given.",
  },
];

export default function PaymentsPage() {
  const sp = useSearchParams();
  const admin = useAdminAuthStore((s) => s.admin);
  const visibleTabs = useMemo(
    () => TABS.filter((t) => !t.perm || canSee(admin, t.perm)),
    [admin],
  );

  const asked = sp.get("tab") as Tab | null;
  const initialTab = visibleTabs.find((t) => t.id === asked)?.id ?? visibleTabs[0]?.id ?? "history";
  const [tab, setTab] = useState<Tab>(initialTab);
  const meta = visibleTabs.find((t) => t.id === tab) ?? visibleTabs[0];

  if (!meta) {
    return (
      <div className="rounded-md border border-border bg-card p-6 text-sm text-muted-foreground">
        You don&apos;t have permission to view any Payments section.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <PageHeader title="Payments" description={meta.description} />

      <div className="sticky top-0 z-20 -mx-4 overflow-x-auto border-b border-border bg-background/95 px-4 py-2 backdrop-blur supports-[backdrop-filter]:bg-background/60 scrollbar-thin">
        <div className="inline-flex min-w-full gap-1">
          {visibleTabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={cn(
                "whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-colors",
                tab === t.id
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {meta.id === "deposits" && <DepositsPanel />}
      {meta.id === "withdrawals" && <WithdrawalsPanel />}
      {meta.id === "banks" && <BankAccountsPanel />}
      {meta.id === "rules" && <WdRulesPanel />}
      {meta.id === "settlements" && <SettlementRequestsPanel />}
      {meta.id === "history" && <HistoryPanel />}
      {meta.id === "rejected" && <RejectedPanel />}
    </div>
  );
}
