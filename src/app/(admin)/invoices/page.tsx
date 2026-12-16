"use client";

import Link from "next/link";
import { AlertTriangle, CheckCircle2, FileText, IndianRupee, Plus } from "lucide-react";
import { DataTable } from "@/components/data-table";
import { Badge, PageHeader, StatCard } from "@/components/ui";
import { invoices, invoiceTotals } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function InvoiceListingPage() {
  const totals = invoices.map((i) => ({ ...i, ...invoiceTotals(i) }));
  const outstanding = totals.reduce((s, i) => s + (i.status === "Draft" ? 0 : i.balance), 0);
  const overdue = totals.filter((i) => i.status === "Overdue").reduce((s, i) => s + i.balance, 0);
  const collected = totals.reduce((s, i) => s + i.paid, 0);

  return (
    <>
      <PageHeader
        title="Invoices"
        description="Bill customers for completed trips and contracts"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Invoices" }]}
        actions={<Link href="/invoices/new" className="btn-primary"><Plus className="h-4 w-4" /> Create Invoice</Link>}
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Invoices" value={invoices.length} icon={FileText} />
        <StatCard label="Outstanding" value={formatCurrency(outstanding)} icon={IndianRupee} tone="amber" />
        <StatCard label="Overdue" value={formatCurrency(overdue)} icon={AlertTriangle} tone="red" />
        <StatCard label="Collected" value={formatCurrency(collected)} icon={CheckCircle2} tone="green" />
      </div>
      <DataTable
        rows={totals}
        exportName="invoices"
        rowHref={(i) => `/invoices/${i.id}`}
        searchText={(i) => `${i.id} ${i.customer} ${i.tripId ?? ""}`}
        searchPlaceholder="Search invoice or customer…"
        filters={[{ label: "Statuses", options: ["Draft", "Sent", "Partially Paid", "Paid", "Overdue"], match: (i, s) => i.status === s }]}
        columns={[
          { key: "id", header: "Invoice #", render: (i) => <span className="font-medium text-slate-900">{i.id}</span>, value: (i) => i.id },
          { key: "customer", header: "Customer" },
          { key: "issueDate", header: "Issued", value: (i) => formatDate(i.issueDate) },
          { key: "dueDate", header: "Due", value: (i) => formatDate(i.dueDate) },
          { key: "total", header: "Total", value: (i) => formatCurrency(i.total) },
          { key: "balance", header: "Balance", value: (i) => formatCurrency(i.balance) },
          { key: "status", header: "Status", value: (i) => i.status, render: (i) => <Badge status={i.status} /> },
        ]}
      />
    </>
  );
}
