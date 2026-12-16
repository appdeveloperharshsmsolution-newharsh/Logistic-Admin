"use client";

import Link from "next/link";
import { History, Plus } from "lucide-react";
import { DataTable } from "@/components/data-table";
import { Badge, LinkTabs, PageHeader, Progress } from "@/components/ui";
import { getDriver, getRoute, getVehicle, trips } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function TripListingPage() {
  const current = trips.filter((t) => t.status !== "Delivered" && t.status !== "Cancelled");
  return (
    <>
      <PageHeader
        title="Trips"
        description="Scheduled and ongoing trips"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Trips" }]}
        actions={
          <>
            <Link href="/trips/history" className="btn-secondary"><History className="h-4 w-4" /> Trip History</Link>
            <Link href="/trips/new" className="btn-primary"><Plus className="h-4 w-4" /> Create Trip</Link>
          </>
        }
      />
      <LinkTabs active="/trips" tabs={[{ label: `Active (${current.length})`, href: "/trips" }, { label: "History", href: "/trips/history" }]} />
      <DataTable
        rows={current}
        exportName="trips"
        rowHref={(t) => `/trips/${t.id}`}
        searchPlaceholder="Search trip, customer, cargo…"
        searchText={(t) => `${t.id} ${t.customer} ${t.cargo} ${getRoute(t.routeId)?.name}`}
        filters={[{ label: "Statuses", options: ["Scheduled", "In Transit", "Delayed"], match: (t, s) => t.status === s }]}
        columns={[
          { key: "id", header: "Trip ID", render: (t) => <span className="font-medium text-slate-900">{t.id}</span>, value: (t) => t.id },
          { key: "customer", header: "Customer" },
          { key: "route", header: "Route", value: (t) => getRoute(t.routeId)?.name ?? "" },
          { key: "vehicle", header: "Vehicle / Driver", value: (t) => `${getVehicle(t.vehicleId)?.registration} / ${getDriver(t.driverId)?.name}`, render: (t) => (
            <div><p>{getVehicle(t.vehicleId)?.registration}</p><p className="text-xs text-slate-500">{getDriver(t.driverId)?.name}</p></div>
          ) },
          { key: "startDate", header: "Start", value: (t) => formatDate(t.startDate) },
          { key: "progress", header: "Progress", value: (t) => `${t.progress}%`, render: (t) => (
            <div className="flex w-28 items-center gap-2"><Progress value={t.progress} /><span className="text-xs">{t.progress}%</span></div>
          ) },
          { key: "freight", header: "Freight", value: (t) => formatCurrency(t.freight) },
          { key: "status", header: "Status", value: (t) => t.status, render: (t) => <Badge status={t.status} /> },
        ]}
      />
    </>
  );
}
