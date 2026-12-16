"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { DataTable } from "@/components/data-table";
import { Badge, PageHeader } from "@/components/ui";
import { routes, trips } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export default function RouteListingPage() {
  return (
    <>
      <PageHeader
        title="Routes"
        description="Saved routes with distance, stops and toll estimates"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Routes" }]}
        actions={<Link href="/routes/new" className="btn-primary"><Plus className="h-4 w-4" /> Create Route</Link>}
      />
      <DataTable
        rows={routes}
        exportName="routes"
        rowHref={(r) => `/routes/${r.id}`}
        searchText={(r) => `${r.id} ${r.name} ${r.origin} ${r.destination} ${r.stops.join(" ")}`}
        searchPlaceholder="Search route, city…"
        filters={[{ label: "Statuses", options: ["Active", "Inactive"], match: (r, s) => (s === "Active") === r.active }]}
        columns={[
          { key: "name", header: "Route", value: (r) => r.name, render: (r) => <div><p className="font-medium text-slate-900">{r.name}</p><p className="text-xs text-slate-500">{r.id}</p></div> },
          { key: "origin", header: "Origin" },
          { key: "destination", header: "Destination" },
          { key: "stops", header: "Stops", value: (r) => r.stops.length },
          { key: "distanceKm", header: "Distance", value: (r) => `${r.distanceKm} km` },
          { key: "estHours", header: "Est. Time", value: (r) => `${r.estHours} h` },
          { key: "tollCost", header: "Toll", value: (r) => formatCurrency(r.tollCost) },
          { key: "trips", header: "Trips", value: (r) => trips.filter((t) => t.routeId === r.id).length },
          { key: "active", header: "Status", value: (r) => (r.active ? "Active" : "Inactive"), render: (r) => <Badge status={r.active ? "Active" : "Inactive"} /> },
        ]}
      />
    </>
  );
}
