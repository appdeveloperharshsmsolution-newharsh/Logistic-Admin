"use client";

import { useMemo, useState } from "react";
import { DataTable } from "@/components/data-table";
import { Badge, LinkTabs, PageHeader } from "@/components/ui";
import { getDriver, getRoute, getVehicle, trips } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function TripHistoryPage() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const past = useMemo(
    () =>
      trips.filter(
        (t) => (t.status === "Delivered" || t.status === "Cancelled") && (!from || t.startDate >= from) && (!to || t.startDate <= to),
      ),
    [from, to],
  );
  const current = trips.filter((t) => t.status !== "Delivered" && t.status !== "Cancelled");

  return (
    <>
      <PageHeader title="Trip History" description="Completed and cancelled trips" breadcrumbs={[{ label: "Trips", href: "/trips" }, { label: "History" }]} />
      <LinkTabs active="/trips/history" tabs={[{ label: `Active (${current.length})`, href: "/trips" }, { label: "History", href: "/trips/history" }]} />
      <DataTable
        rows={past}
        exportName="trip-history"
        rowHref={(t) => `/trips/${t.id}`}
        searchText={(t) => `${t.id} ${t.customer} ${t.cargo}`}
        searchPlaceholder="Search trip or customer…"
        filters={[{ label: "Outcomes", options: ["Delivered", "Cancelled"], match: (t, s) => t.status === s }]}
        toolbar={
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <input type="date" className="input w-auto" value={from} onChange={(e) => setFrom(e.target.value)} aria-label="From date" />
            <span>to</span>
            <input type="date" className="input w-auto" value={to} onChange={(e) => setTo(e.target.value)} aria-label="To date" />
          </div>
        }
        columns={[
          { key: "id", header: "Trip ID", render: (t) => <span className="font-medium text-slate-900">{t.id}</span>, value: (t) => t.id },
          { key: "customer", header: "Customer" },
          { key: "route", header: "Route", value: (t) => getRoute(t.routeId)?.name ?? "" },
          { key: "vehicle", header: "Vehicle", value: (t) => getVehicle(t.vehicleId)?.registration ?? "" },
          { key: "driver", header: "Driver", value: (t) => getDriver(t.driverId)?.name ?? "" },
          { key: "date", header: "Date", value: (t) => formatDate(t.startDate) },
          { key: "freight", header: "Freight", value: (t) => formatCurrency(t.freight) },
          { key: "status", header: "Status", value: (t) => t.status, render: (t) => <Badge status={t.status} /> },
        ]}
      />
    </>
  );
}
