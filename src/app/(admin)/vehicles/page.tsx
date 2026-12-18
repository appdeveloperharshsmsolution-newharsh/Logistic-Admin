"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Truck, Wrench, CircleOff, CircleCheck } from "lucide-react";
import { DataTable } from "@/components/data-table";
import { Badge, PageHeader, StatCard } from "@/components/ui";
import { api, errorMessage, type Page } from "@/lib/api";
import type { Driver, Vehicle } from "@/lib/types";
import { formatNumber } from "@/lib/utils";

const TYPES = ["Tipper", "Container", "Box Truck", "Trailer", "Tanker", "Mini Truck", "Pickup"];

export default function VehicleListingPage() {
  const [vehicles, setVehicles] = useState<Vehicle[] | null>(null);
  const [driverNames, setDriverNames] = useState<Map<string, string>>(new Map());
  const [error, setError] = useState("");

  useEffect(() => {
    // The table searches, filters and pages in the browser, so load the whole fleet (up to the API's 500-row limit).
    api<Page<Vehicle>>("/vehicles?limit=500")
      .then((r) => setVehicles(r.data))
      .catch((e) => setError(errorMessage(e)));
    api<Page<Driver>>("/drivers?limit=500")
      .then((r) => setDriverNames(new Map(r.data.map((d) => [d.id, d.name]))))
      .catch(() => {}); // without driver access the column just shows IDs
  }, []);

  const rows = useMemo(() => vehicles ?? [], [vehicles]);
  const count = (s: Vehicle["status"]) => rows.filter((v) => v.status === s).length;
  const driverName = (id?: string | null) => (id ? driverNames.get(id) ?? id : "Unassigned");
  const stat = (n: number) => (vehicles ? n : "…");

  return (
    <>
      <PageHeader
        title="Vehicles"
        description="All vehicles registered in your fleet"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Vehicles" }]}
        actions={<Link href="/vehicles/new" className="btn-primary"><Plus className="h-4 w-4" /> Add Vehicle</Link>}
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total" value={stat(rows.length)} icon={Truck} />
        <StatCard label="Active" value={stat(count("Active"))} icon={CircleCheck} tone="green" />
        <StatCard label="In Maintenance" value={stat(count("In Maintenance"))} icon={Wrench} tone="amber" />
        <StatCard label="Idle / Inactive" value={stat(count("Idle") + count("Inactive"))} icon={CircleOff} tone="slate" />
      </div>
      {error ? (
        <p role="alert" className="card px-5 py-4 text-sm text-red-700">Could not load vehicles: {error}</p>
      ) : !vehicles ? (
        <p className="card px-5 py-8 text-center text-sm text-slate-500">Loading vehicles…</p>
      ) : (
        <DataTable
          rows={rows}
          exportName="vehicles"
          rowHref={(v) => `/vehicles/${v.id}`}
          searchPlaceholder="Search registration, make, model…"
          searchText={(v) => `${v.id} ${v.registration} ${v.make} ${v.model}`}
          filters={[
            { label: "Statuses", options: ["Active", "In Maintenance", "Idle", "Inactive"], match: (v, s) => v.status === s },
            { label: "Types", options: TYPES, match: (v, t) => v.type === t },
          ]}
          columns={[
            {
              key: "registration",
              header: "Vehicle",
              render: (v) => (
                <div>
                  <p className="font-medium text-slate-900">{v.registration}</p>
                  <p className="text-xs text-slate-500">{v.id}</p>
                </div>
              ),
              value: (v) => v.registration,
            },
            { key: "model", header: "Make / Model", value: (v) => `${v.make} ${v.model}` },
            { key: "type", header: "Type" },
            { key: "capacityTons", header: "Capacity", value: (v) => `${v.capacityTons} t` },
            { key: "driver", header: "Driver", value: (v) => driverName(v.driverId) },
            { key: "odometerKm", header: "Odometer", value: (v) => `${formatNumber(v.odometerKm)} km` },
            { key: "status", header: "Status", render: (v) => <Badge status={v.status} />, value: (v) => v.status },
          ]}
        />
      )}
    </>
  );
}
