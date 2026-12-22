"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { DataTable } from "@/components/data-table";
import { Badge, PageHeader, StatCard } from "@/components/ui";
import { api, errorMessage, type Page } from "@/lib/api";
import type { Payout } from "@/lib/types";
import { formatCurrency, formatDateTime } from "@/lib/utils";

export default function PayoutListingPage() {
  const [payouts, setPayouts] = useState<Payout[] | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(() => {
    api<Page<Payout>>("/payouts?limit=500")
      .then((r) => setPayouts(r.data))
      .catch((e) => setError(errorMessage(e)));
  }, []);
  useEffect(load, [load]);

  const rows = useMemo(() => payouts ?? [], [payouts]);
  const sum = (s: Payout["status"]) => rows.filter((p) => p.status === s).reduce((t, p) => t + p.amount, 0);
  const stat = (v: string) => (payouts ? v : "…");

  const mark = async (p: Payout, status: "Paid" | "Failed") => {
    const text = status === "Paid"
      ? `Confirm ${formatCurrency(p.amount)} was sent to ${p.driverName} (${p.bankAccount ?? "no bank on file"})?`
      : `Mark this payout as failed? ${formatCurrency(p.amount)} goes back to ${p.driverName}'s balance.`;
    if (!window.confirm(text)) return;
    setBusy(p.id);
    setError("");
    try {
      const saved = await api<Payout>(`/payouts/${encodeURIComponent(p.id)}`, { method: "PATCH", body: { status } });
      setPayouts((list) => (list ?? []).map((x) => (x.id === saved.id ? saved : x)));
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(null);
    }
  };

  return (
    <>
      <PageHeader
        title="Driver Payouts"
        description="Withdrawals drivers requested from their app earnings. Send the money, then mark it paid."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Driver Payouts" }]}
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="To Pay" value={stat(formatCurrency(sum("Processing")))} icon={Clock} tone="amber" hint={payouts ? `${rows.filter((p) => p.status === "Processing").length} requests` : undefined} />
        <StatCard label="Paid" value={stat(formatCurrency(sum("Paid")))} icon={CheckCircle2} tone="green" />
        <StatCard label="Failed" value={stat(formatCurrency(sum("Failed")))} icon={XCircle} tone="red" />
      </div>
      {error && <p role="alert" className="card mb-4 px-5 py-4 text-sm text-red-700">{error}</p>}
      {!payouts ? (
        !error && <p className="card px-5 py-8 text-center text-sm text-slate-500">Loading payouts…</p>
      ) : (
        <DataTable
          rows={rows}
          exportName="driver-payouts"
          searchPlaceholder="Search driver or payout ID…"
          searchText={(p) => `${p.id} ${p.driverName} ${p.driverId}`}
          filters={[{ label: "Statuses", options: ["Processing", "Paid", "Failed"], match: (p, s) => p.status === s }]}
          columns={[
            { key: "id", header: "Payout", render: (p) => <span className="font-medium text-slate-900">{p.id}</span>, value: (p) => p.id },
            {
              key: "driver",
              header: "Driver",
              render: (p) => (
                <div>
                  <p className="text-slate-900">{p.driverName}</p>
                  <p className="text-xs text-slate-500">{p.driverId} · {p.driverPhone}</p>
                </div>
              ),
              value: (p) => p.driverName,
            },
            { key: "bank", header: "Bank Account", value: (p) => p.bankAccount ?? "—" },
            { key: "amount", header: "Amount", value: (p) => formatCurrency(p.amount) },
            { key: "createdAt", header: "Requested", value: (p) => formatDateTime(p.createdAt) },
            { key: "status", header: "Status", render: (p) => <Badge status={p.status} />, value: (p) => p.status },
            {
              key: "action",
              header: "",
              value: () => "",
              render: (p) =>
                p.status === "Processing" ? (
                  <div className="flex justify-end gap-2">
                    <button type="button" className="btn-secondary py-1 text-xs" disabled={busy === p.id} onClick={() => mark(p, "Failed")}>Failed</button>
                    <button type="button" className="btn-primary py-1 text-xs" disabled={busy === p.id} onClick={() => mark(p, "Paid")}>Mark Paid</button>
                  </div>
                ) : null,
            },
          ]}
        />
      )}
    </>
  );
}
