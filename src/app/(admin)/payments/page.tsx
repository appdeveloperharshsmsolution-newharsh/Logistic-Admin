"use client";

import Link from "next/link";
import { CheckCircle2, Clock, IndianRupee, XCircle } from "lucide-react";
import { DataTable } from "@/components/data-table";
import { Badge, PageHeader, StatCard } from "@/components/ui";
import { payments } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function PaymentListingPage() {
  const sum = (s: string) => payments.filter((p) => p.status === s).reduce((a, p) => a + p.amount, 0);
  return (
    <>
      <PageHeader title="Payments" description="Customer payments received against invoices" breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Payments" }]} />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Received" value={formatCurrency(sum("Completed"))} icon={CheckCircle2} tone="green" />
        <StatCard label="Pending" value={formatCurrency(sum("Pending"))} icon={Clock} tone="amber" />
        <StatCard label="Failed" value={formatCurrency(sum("Failed"))} icon={XCircle} tone="red" />
        <StatCard label="Refunded" value={formatCurrency(sum("Refunded"))} icon={IndianRupee} tone="slate" />
      </div>
      <DataTable
        rows={payments}
        exportName="payments"
        rowHref={(p) => `/payments/${p.id}`}
        searchText={(p) => `${p.id} ${p.invoiceId} ${p.customer} ${p.reference}`}
        searchPlaceholder="Search payment, invoice, reference…"
        filters={[
          { label: "Statuses", options: ["Completed", "Pending", "Failed", "Refunded"], match: (p, s) => p.status === s },
          { label: "Methods", options: ["NEFT", "RTGS", "UPI", "Cheque"], match: (p, m) => p.method === m },
        ]}
        columns={[
          { key: "id", header: "Payment ID", render: (p) => <span className="font-medium text-slate-900">{p.id}</span>, value: (p) => p.id },
          { key: "invoiceId", header: "Invoice", value: (p) => p.invoiceId, render: (p) => <Link href={`/invoices/${p.invoiceId}`} className="text-brand-600 hover:underline">{p.invoiceId}</Link> },
          { key: "customer", header: "Customer" },
          { key: "date", header: "Date", value: (p) => formatDate(p.date) },
          { key: "method", header: "Method" },
          { key: "reference", header: "Reference" },
          { key: "amount", header: "Amount", value: (p) => formatCurrency(p.amount) },
          { key: "status", header: "Status", value: (p) => p.status, render: (p) => <Badge status={p.status} /> },
        ]}
      />
    </>
  );
}
