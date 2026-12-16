"use client";

import Link from "next/link";
import { CheckCircle2, Clock, IndianRupee, Pencil, Plus } from "lucide-react";
import { DataTable } from "@/components/data-table";
import { DonutChart } from "@/components/charts";
import { Badge, Card, PageHeader, StatCard } from "@/components/ui";
import { expenses, getVehicle } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function ExpenseListingPage() {
  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const sum = (s: string) => expenses.filter((e) => e.status === s).reduce((a, e) => a + e.amount, 0);
  const categories = [...new Set(expenses.map((e) => e.category))];
  return (
    <>
      <PageHeader
        title="Expenses"
        description="Operational expenses and driver claims"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Expenses" }]}
        actions={<Link href="/expenses/new" className="btn-primary"><Plus className="h-4 w-4" /> Add Expense</Link>}
      />
      <div className="mb-6 grid gap-6 xl:grid-cols-3">
        <div className="grid gap-4 xl:col-span-2 sm:grid-cols-3">
          <StatCard label="Total (Dec)" value={formatCurrency(total)} icon={IndianRupee} />
          <StatCard label="Approved" value={formatCurrency(sum("Approved"))} icon={CheckCircle2} tone="green" />
          <StatCard label="Pending Approval" value={formatCurrency(sum("Pending"))} icon={Clock} tone="amber" />
        </div>
        <Card title="By Category">
          <DonutChart size={110} data={categories.map((c) => ({ label: c, value: expenses.filter((e) => e.category === c).reduce((s, e) => s + e.amount, 0) }))} />
        </Card>
      </div>
      <DataTable
        rows={expenses}
        exportName="expenses"
        searchText={(e) => `${e.id} ${e.category} ${e.description} ${e.paidBy}`}
        searchPlaceholder="Search expenses…"
        filters={[
          { label: "Categories", options: categories, match: (e, c) => e.category === c },
          { label: "Statuses", options: ["Approved", "Pending", "Rejected"], match: (e, s) => e.status === s },
        ]}
        columns={[
          { key: "id", header: "ID", render: (e) => <span className="font-medium text-slate-900">{e.id}</span>, value: (e) => e.id },
          { key: "date", header: "Date", value: (e) => formatDate(e.date) },
          { key: "category", header: "Category" },
          { key: "description", header: "Description", className: "max-w-xs truncate" },
          { key: "vehicle", header: "Vehicle", value: (e) => getVehicle(e.vehicleId)?.registration ?? "—" },
          { key: "tripId", header: "Trip", value: (e) => e.tripId ?? "—", render: (e) => e.tripId ? <Link href={`/trips/${e.tripId}`} className="text-brand-600 hover:underline">{e.tripId}</Link> : "—" },
          { key: "paidBy", header: "Paid By" },
          { key: "amount", header: "Amount", value: (e) => formatCurrency(e.amount) },
          { key: "status", header: "Status", value: (e) => e.status, render: (e) => <Badge status={e.status} /> },
          { key: "edit", header: "", value: () => "", render: (e) => <Link href={`/expenses/${e.id}/edit`} className="btn-ghost" aria-label="Edit"><Pencil className="h-4 w-4" /></Link> },
        ]}
      />
    </>
  );
}
