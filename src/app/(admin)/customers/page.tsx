"use client";

import { useEffect, useMemo, useState } from "react";
import { Ban, Contact, UserCheck, Wallet } from "lucide-react";
import { DataTable } from "@/components/data-table";
import { Badge, PageHeader, StatCard } from "@/components/ui";
import { api, errorMessage, type Page } from "@/lib/api";
import type { Customer } from "@/lib/types";
import { formatCurrency, formatDateTime } from "@/lib/utils";

export default function CustomerListingPage() {
  const [customers, setCustomers] = useState<Customer[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api<Page<Customer>>("/customers?limit=500")
      .then((r) => setCustomers(r.data))
      .catch((e) => setError(errorMessage(e)));
  }, []);

  const rows = useMemo(() => customers ?? [], [customers]);
  const stat = (v: string | number) => (customers ? v : "…");

  return (
    <>
      <PageHeader
        title="Customers"
        description="People who book shipments in the LogiX mobile app"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Customers" }]}
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total" value={stat(rows.length)} icon={Contact} />
        <StatCard label="Active" value={stat(rows.filter((c) => c.status === "Active").length)} icon={UserCheck} tone="green" />
        <StatCard label="Blocked" value={stat(rows.filter((c) => c.status === "Blocked").length)} icon={Ban} tone="red" />
        <StatCard label="Wallet Balances" value={stat(formatCurrency(rows.reduce((s, c) => s + c.wallet, 0)))} icon={Wallet} tone="violet" hint="Owed to customers" />
      </div>
      {error ? (
        <p role="alert" className="card px-5 py-4 text-sm text-red-700">Could not load customers: {error}</p>
      ) : !customers ? (
        <p className="card px-5 py-8 text-center text-sm text-slate-500">Loading customers…</p>
      ) : (
        <DataTable
          rows={rows}
          exportName="customers"
          rowHref={(c) => `/customers/${c.id}`}
          searchPlaceholder="Search name, phone, email, company…"
          searchText={(c) => `${c.id} ${c.name} ${c.phone} ${c.email ?? ""} ${c.company ?? ""}`}
          filters={[{ label: "Statuses", options: ["Active", "Blocked"], match: (c, s) => c.status === s }]}
          columns={[
            {
              key: "name",
              header: "Customer",
              render: (c) => (
                <div>
                  <p className="font-medium text-slate-900">{c.name}</p>
                  <p className="text-xs text-slate-500">{c.id}</p>
                </div>
              ),
              value: (c) => c.name,
            },
            { key: "phone", header: "Phone" },
            { key: "company", header: "Company", value: (c) => c.company || "—" },
            { key: "shipments", header: "Shipments", value: (c) => c.shipments },
            { key: "spent", header: "Spent", value: (c) => formatCurrency(c.spent) },
            { key: "wallet", header: "Wallet", value: (c) => formatCurrency(c.wallet) },
            { key: "lastLogin", header: "Last Login", value: (c) => (c.lastLogin ? formatDateTime(c.lastLogin) : "—") },
            { key: "status", header: "Status", render: (c) => <Badge status={c.status} />, value: (c) => c.status },
          ]}
        />
      )}
    </>
  );
}
