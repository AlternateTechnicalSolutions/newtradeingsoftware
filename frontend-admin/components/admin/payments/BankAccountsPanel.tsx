"use client";

import { useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Edit2, Loader2, Plus, QrCode, Trash2, Upload, X } from "lucide-react";
import { PayinOutAPI } from "@/lib/api";
import { API_URL } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { UpiQR } from "@/components/common/UpiQR";
import { useAdminAuthStore } from "@/stores/authStore";
import { canEdit } from "@/lib/permissions";

type Bank = {
  id?: string;
  bank_name: string;
  account_holder: string;
  account_number: string;
  ifsc_code: string;
  upi_id?: string;
  qr_code_url?: string | null;
  is_active: boolean;
  is_default: boolean;
  // Broker-only: false ⇒ inherited from parent admin's pool. Frontend
  // renders an "Inherited" badge and disables edit/delete on those rows.
  // True / undefined (legacy responses) ⇒ owned by caller, fully editable.
  editable?: boolean;
};

const EMPTY: Bank = {
  bank_name: "",
  account_holder: "",
  account_number: "",
  ifsc_code: "",
  upi_id: "",
  qr_code_url: "",
  is_active: true,
  is_default: false,
};

function resolveAssetUrl(url: string) {
  return url.startsWith("http") ? url : `${API_URL}${url}`;
}

export function BankAccountsPanel() {
  const qc = useQueryClient();
  const admin = useAdminAuthStore((s) => s.admin);
  const canWriteBanks = canEdit(admin, "banks");
  const { data: banks, isFetching } = useQuery({
    queryKey: ["admin", "bank-accounts"],
    queryFn: () => PayinOutAPI.bankAccounts(),
  });
  const [editing, setEditing] = useState<Bank | null>(null);
  const [previewQr, setPreviewQr] = useState<{
    qrUrl?: string | null;
    upiId?: string;
    payee?: string;
    bankName?: string;
  } | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploadingQr, setUploadingQr] = useState(false);
  const qrFileRef = useRef<HTMLInputElement | null>(null);

  function open(b?: Bank) {
    setEditing(b ? { ...b } : { ...EMPTY });
  }

  async function onUploadQr(file: File) {
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file (PNG, JPG, or WEBP)");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("QR image too large (max 5 MB)");
      return;
    }
    setUploadingQr(true);
    try {
      const r = await PayinOutAPI.uploadBankQr(file);
      setEditing((cur) => (cur ? { ...cur, qr_code_url: r.url } : cur));
      toast.success("QR code image uploaded");
    } catch (e: any) {
      const detail =
        e?.response?.data?.error?.message ??
        e?.response?.data?.detail ??
        e?.message ??
        "QR upload failed";
      toast.error(String(detail));
    } finally {
      setUploadingQr(false);
    }
  }

  async function save() {
    if (!editing) return;
    if (
      !editing.bank_name.trim() ||
      !editing.account_holder.trim() ||
      !editing.account_number.trim() ||
      !editing.ifsc_code.trim()
    ) {
      toast.error("Bank name, holder, account no. and IFSC are required");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        bank_name: editing.bank_name.trim(),
        account_holder: editing.account_holder.trim(),
        account_number: editing.account_number.trim(),
        ifsc_code: editing.ifsc_code.trim(),
        upi_id: editing.upi_id?.trim() || null,
        qr_code_url: editing.qr_code_url?.trim() || null,
        is_active: editing.is_active,
        is_default: editing.is_default,
      };
      if (editing.id) {
        await PayinOutAPI.updateBank(editing.id, payload);
        toast.success("Bank account updated");
      } else {
        await PayinOutAPI.createBank(payload);
        toast.success("Bank account added");
      }
      setEditing(null);
      qc.invalidateQueries({ queryKey: ["admin", "bank-accounts"] });
    } catch (e: any) {
      const detail =
        e?.response?.data?.error?.message ??
        e?.response?.data?.detail ??
        e?.message ??
        "Save failed";
      toast.error(String(detail));
    } finally {
      setSaving(false);
    }
  }

  async function remove(b: Bank) {
    if (!b.id) return;
    if (!confirm(`Delete ${b.bank_name} (${b.account_number})? Users will no longer see it.`)) return;
    try {
      await PayinOutAPI.deleteBank(b.id);
      toast.success("Deleted");
      qc.invalidateQueries({ queryKey: ["admin", "bank-accounts"] });
    } catch (e: any) {
      toast.error(e.message);
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs text-muted-foreground">
          {banks?.length ?? 0} payment method{(banks?.length ?? 0) === 1 ? "" : "s"} — visible to your clients on the
          deposit screen. Upload your bank details &amp; QR code here.
        </div>
        <Button
          onClick={() => open()}
          disabled={!canWriteBanks}
          title={!canWriteBanks ? "View-only access — Edit permission required" : undefined}
        >
          <Plus className="size-4" /> Add Bank / QR Code
        </Button>
      </div>

      {isFetching && !banks ? (
        <div className="text-sm text-muted-foreground">Loading…</div>
      ) : (banks?.length ?? 0) === 0 ? (
        <div className="rounded-md border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
          No payment methods yet. Add your bank account, UPI ID, and QR code so clients can deposit funds.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {banks!.map((b: Bank) => (
            <div
              key={b.id}
              className={cn(
                "relative space-y-2.5 rounded-lg border p-4",
                b.is_active ? "border-border bg-card" : "border-border/50 bg-muted/20 opacity-60",
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-medium">{b.bank_name}</div>
                  <div className="text-xs text-muted-foreground">{b.account_holder}</div>
                </div>
                <div className="flex flex-wrap justify-end gap-1">
                  {b.editable === false && (
                    <span
                      className="rounded-full bg-brand-500/15 px-2 py-0.5 text-[10px] text-brand-500"
                      title="From your admin's pool — read-only here. Add your own bank below to override for your clients."
                    >
                      INHERITED
                    </span>
                  )}
                  {b.is_default && (
                    <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] text-primary">DEFAULT</span>
                  )}
                  {!b.is_active && (
                    <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">DISABLED</span>
                  )}
                </div>
              </div>

              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1 space-y-0.5 text-xs">
                  <div className="font-mono">A/C: {b.account_number}</div>
                  <div className="font-mono">IFSC: {b.ifsc_code}</div>
                  {b.upi_id && <div className="truncate font-mono text-primary">UPI: {b.upi_id}</div>}
                </div>
                {b.qr_code_url && (
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewQr({
                        qrUrl: b.qr_code_url,
                        upiId: b.upi_id,
                        payee: b.account_holder,
                        bankName: b.bank_name,
                      })
                    }
                    className="shrink-0 overflow-hidden rounded-md border border-border bg-white p-1 transition hover:border-primary"
                    title="Click to enlarge QR code"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={resolveAssetUrl(b.qr_code_url)}
                      alt="Bank QR"
                      className="size-12 object-contain"
                    />
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between pt-1">
                {b.qr_code_url || b.upi_id ? (
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewQr({
                        qrUrl: b.qr_code_url,
                        upiId: b.upi_id,
                        payee: b.account_holder,
                        bankName: b.bank_name,
                      })
                    }
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
                  >
                    <QrCode className="size-3.5" /> {b.qr_code_url ? "View Uploaded QR" : "View UPI QR"}
                  </button>
                ) : (
                  <span />
                )}

                <div className="flex justify-end gap-1">
                  {(() => {
                    const rowEditable = b.editable !== false && canWriteBanks;
                    const tip = !rowEditable
                      ? b.editable === false
                        ? "Inherited from admin — edit from admin account"
                        : "View-only access"
                      : undefined;
                    return (
                      <>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => open(b)}
                          aria-label="Edit"
                          disabled={!rowEditable}
                          title={tip}
                        >
                          <Edit2 className="size-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => remove(b)}
                          aria-label="Delete"
                          disabled={!rowEditable}
                          title={tip}
                        >
                          <Trash2 className="size-3.5 text-destructive" />
                        </Button>
                      </>
                    );
                  })()}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={!!editing} onOpenChange={(v) => !v && setEditing(null)}>
        <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing?.id ? "Edit Bank Account & QR" : "Add Bank Account & QR"}</DialogTitle>
            <DialogDescription>
              Clients under your account will see these bank details and QR code when depositing funds.
            </DialogDescription>
          </DialogHeader>
          {editing && (
            <div className="grid grid-cols-2 gap-3 text-sm">
              <Field label="Bank name *">
                <Input
                  value={editing.bank_name}
                  onChange={(e) => setEditing({ ...editing, bank_name: e.target.value })}
                  placeholder="e.g. HDFC Bank"
                />
              </Field>
              <Field label="Account holder *">
                <Input
                  value={editing.account_holder}
                  onChange={(e) => setEditing({ ...editing, account_holder: e.target.value })}
                  placeholder="Account holder name"
                />
              </Field>
              <Field label="Account number *">
                <Input
                  value={editing.account_number}
                  onChange={(e) => setEditing({ ...editing, account_number: e.target.value })}
                  placeholder="Bank account number"
                />
              </Field>
              <Field label="IFSC code *">
                <Input
                  value={editing.ifsc_code}
                  onChange={(e) => setEditing({ ...editing, ifsc_code: e.target.value.toUpperCase() })}
                  className="uppercase"
                  placeholder="HDFC0001234"
                />
              </Field>
              <div className="col-span-2">
                <Field label="UPI ID (optional)">
                  <Input
                    value={editing.upi_id ?? ""}
                    onChange={(e) => setEditing({ ...editing, upi_id: e.target.value })}
                    placeholder="merchant@bank"
                  />
                </Field>
              </div>

              {/* QR Code Upload + Preview */}
              <div className="col-span-2 space-y-2">
                <Label className="text-xs">Payment QR Code Image (recommended)</Label>
                <input
                  ref={qrFileRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) void onUploadQr(f);
                    e.target.value = "";
                  }}
                />
                <div className="flex flex-col gap-3 rounded-lg border border-border bg-muted/15 p-3 sm:flex-row sm:items-center">
                  {editing.qr_code_url ? (
                    <div className="relative shrink-0 self-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={resolveAssetUrl(editing.qr_code_url)}
                        alt="Uploaded QR"
                        className="size-32 rounded-md border border-border bg-white object-contain p-1"
                      />
                      <button
                        type="button"
                        onClick={() => setEditing({ ...editing, qr_code_url: "" })}
                        className="absolute -right-2 -top-2 rounded-full bg-destructive p-1 text-white shadow hover:opacity-90"
                        aria-label="Remove QR image"
                        title="Remove uploaded QR image"
                      >
                        <X className="size-3" />
                      </button>
                    </div>
                  ) : editing.upi_id?.trim() ? (
                    <div className="shrink-0 self-center">
                      <UpiQR upiId={editing.upi_id} payeeName={editing.account_holder} size={128} />
                    </div>
                  ) : (
                    <div className="grid size-28 shrink-0 place-items-center self-center rounded-md border border-dashed border-border bg-background/50 text-muted-foreground">
                      <QrCode className="size-8 opacity-40" />
                    </div>
                  )}

                  <div className="flex-1 space-y-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={uploadingQr}
                      onClick={() => qrFileRef.current?.click()}
                      className="w-full sm:w-auto"
                    >
                      {uploadingQr ? (
                        <>
                          <Loader2 className="size-3.5 animate-spin" /> Uploading QR…
                        </>
                      ) : (
                        <>
                          <Upload className="size-3.5" />{" "}
                          {editing.qr_code_url ? "Replace QR Image" : "Upload QR Image"}
                        </>
                      )}
                    </Button>
                    <p className="text-[11px] leading-relaxed text-muted-foreground">
                      {editing.qr_code_url
                        ? "Uploaded QR image will be displayed directly to your clients on the Deposit screen."
                        : "Upload your PhonePe / GPay / Paytm / Bank QR image (PNG, JPG, WEBP · max 5 MB). If left blank, a QR is auto-generated from the UPI ID."}
                    </p>
                  </div>
                </div>
              </div>

              <label className="col-span-2 flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={editing.is_active}
                  onChange={(e) => setEditing({ ...editing, is_active: e.target.checked })}
                  className="size-4 accent-primary"
                />
                Active (visible to users)
              </label>
              <label className="col-span-2 flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={editing.is_default}
                  onChange={(e) => setEditing({ ...editing, is_default: e.target.checked })}
                  className="size-4 accent-primary"
                />
                Make this the default (shown first to users)
              </label>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button onClick={save} loading={saving} disabled={uploadingQr}>
              {editing?.id ? "Update" : "Add"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!previewQr} onOpenChange={(v) => !v && setPreviewQr(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>{previewQr?.bankName || "Payment QR Code"}</DialogTitle>
            <DialogDescription>
              {previewQr?.payee}
              {previewQr?.upiId ? ` · ${previewQr.upiId}` : ""}
            </DialogDescription>
          </DialogHeader>
          {previewQr && (
            <div className="flex justify-center pb-2">
              {previewQr.qrUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={resolveAssetUrl(previewQr.qrUrl)}
                  alt="Uploaded QR Code"
                  className="max-h-72 w-full rounded-lg border border-border bg-white object-contain p-2"
                />
              ) : (
                <UpiQR upiId={previewQr.upiId} payeeName={previewQr.payee} size={256} />
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs">{label}</Label>
      {children}
    </div>
  );
}
