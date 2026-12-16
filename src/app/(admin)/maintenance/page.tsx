"use client";

import Link from "next/link";
import { AlertTriangle, CalendarClock, CheckCircle2, IndianRupee, Plus } from "lucide-react";
import { DataTable } from "@/components/data-table";
import { Badge, PageHeader, StatCard } from "@/components/ui";
import { getVehicle, maintenance } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function MaintenanceListingPage() {
  const count = (s: string) => maintenance.filter((m) => m.status === s).length;
  return (
    <>
      <PageHeader
        title="Maintenance"
        description="Service schedules, repairs and history"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Maintenance" }]}
        actions={<Link href="/maintenance/new" className="btn-primary"><Plus className="h-4 w-4" /> Schedule Maintenance</Link>}
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Scheduled" value={count("Scheduled")} icon={CalendarClock} />
        <StatCard label="Overdue" value={count("Overdue")} icon={AlertTriangle} tone="red" />
        <StatCard label="Completed" value={count("Completed")} icon={CheckCircle2} tone="green" />
        <StatCard label="Total Cost" value={formatCurrency(maintenance.reduce((s, m) => s + m.cost, 0))} icon={IndianRupee} tone="amber" />
      </div>
      <DataTable
        rows={maintenance}
        exportName="maintenance"
        rowHref={(m) => `/maintenance/${m.id}`}
        searchText={(m) => `${m.id} ${m.type} ${m.vendor} ${getVehicle(m.vehicleId)?.registration}`}
        searchPlaceholder="Search service, vendor, vehicle…"
        filters={[{ label: "Statuses", options: ["Scheduled", "In Progress", "Completed", "Overdue"], match: (m, s) => m.status === s }]}
        columns={[
          { key: "id", header: "ID", render: (m) => <span className="font-medium text-slate-900">{m.id}</span>, value: (m) => m.id },
          { key: "vehicle", header: "Vehicle", value: (m) => getVehicle(m.vehicleId)?.registration ?? "" },
          { key: "type", header: "Service Type" },
          { key: "scheduledDate", header: "Scheduled", value: (m) => formatDate(m.scheduledDate) },
          { key: "vendor", header: "Vendor" },
          { key: "cost", header: "Cost", value: (m) => formatCurrency(m.cost) },
          { key: "status", header: "Status", value: (m) => m.status, render: (m) => <Badge status={m.status} /> },
        ]}
      />
    </>
  );
}
