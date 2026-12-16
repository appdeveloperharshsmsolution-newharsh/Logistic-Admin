"use client";

import Link from "next/link";
import { Plus, Send, Clock, CheckCircle2, UserCheck } from "lucide-react";
import { DataTable } from "@/components/data-table";
import { Badge, PageHeader, StatCard } from "@/components/ui";
import { dispatches, getDriver, getVehicle } from "@/lib/data";
import { formatDateTime } from "@/lib/utils";

export default function DispatchListingPage() {
  const count = (s: string) => dispatches.filter((d) => d.status === s).length;
  return (
    <>
      <PageHeader
        title="Dispatch"
        description="Assign vehicles and drivers to outgoing loads"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Dispatch" }]}
        actions={<Link href="/dispatch/new" className="btn-primary"><Plus className="h-4 w-4" /> New Assignment</Link>}
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Pending" value={count("Pending")} icon={Clock} tone="amber" />
        <StatCard label="Assigned" value={count("Assigned")} icon={UserCheck} tone="blue" />
        <StatCard label="Dispatched" value={count("Dispatched")} icon={Send} tone="violet" />
        <StatCard label="Completed" value={count("Completed")} icon={CheckCircle2} tone="green" />
      </div>
      <DataTable
        rows={dispatches}
        exportName="dispatch"
        searchText={(d) => `${d.id} ${d.tripId} ${d.notes} ${getVehicle(d.vehicleId)?.registration ?? ""} ${getDriver(d.driverId)?.name ?? ""}`}
        filters={[
          { label: "Statuses", options: ["Pending", "Assigned", "Dispatched", "Completed"], match: (d, s) => d.status === s },
          { label: "Priorities", options: ["Low", "Normal", "High", "Urgent"], match: (d, s) => d.priority === s },
        ]}
        columns={[
          { key: "id", header: "Dispatch ID", render: (d) => <span className="font-medium text-slate-900">{d.id}</span>, value: (d) => d.id },
          { key: "tripId", header: "Trip", value: (d) => d.tripId || "—", render: (d) => d.tripId ? <Link href={`/trips/${d.tripId}`} className="text-brand-600 hover:underline">{d.tripId}</Link> : "—" },
          { key: "vehicle", header: "Vehicle", value: (d) => getVehicle(d.vehicleId)?.registration ?? "Unassigned" },
          { key: "driver", header: "Driver", value: (d) => getDriver(d.driverId)?.name ?? "Unassigned" },
          { key: "scheduledAt", header: "Scheduled", value: (d) => formatDateTime(d.scheduledAt) },
          { key: "priority", header: "Priority", value: (d) => d.priority, render: (d) => <Badge status={d.priority} /> },
          { key: "notes", header: "Notes", className: "max-w-xs truncate", value: (d) => d.notes || "—" },
          { key: "status", header: "Status", value: (d) => d.status, render: (d) => <Badge status={d.status} /> },
          {
            key: "action",
            header: "",
            value: () => "",
            render: (d) => d.status === "Pending" ? <Link href={`/dispatch/new?from=${d.id}`} className="btn-secondary py-1 text-xs">Assign</Link> : null,
          },
        ]}
      />
    </>
  );
}
