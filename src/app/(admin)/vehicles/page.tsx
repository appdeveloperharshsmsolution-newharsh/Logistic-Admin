"use client";

import Link from "next/link";
import { Plus, Truck, Wrench, CircleOff, CircleCheck } from "lucide-react";
import { DataTable } from "@/components/data-table";
import { Badge, PageHeader, StatCard } from "@/components/ui";
import { getDriver, vehicles } from "@/lib/data";
import type { Vehicle } from "@/lib/types";
import { formatNumber } from "@/lib/utils";

export default function VehicleListingPage() {
  const count = (s: Vehicle["status"]) => vehicles.filter((v) => v.status === s).length;
  return (
    <>
      <PageHeader
        title="Vehicles"
        description="All vehicles registered in your fleet"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Vehicles" }]}
        actions={<Link href="/vehicles/new" className="btn-primary"><Plus className="h-4 w-4" /> Add Vehicle</Link>}
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total" value={vehicles.length} icon={Truck} />
        <StatCard label="Active" value={count("Active")} icon={CircleCheck} tone="green" />
        <StatCard label="In Maintenance" value={count("In Maintenance")} icon={Wrench} tone="amber" />
        <StatCard label="Idle / Inactive" value={count("Idle") + count("Inactive")} icon={CircleOff} tone="slate" />
      </div>
      <DataTable
        rows={vehicles}
        exportName="vehicles"
        rowHref={(v) => `/vehicles/${v.id}`}
        searchPlaceholder="Search registration, make, model…"
        searchText={(v) => `${v.id} ${v.registration} ${v.make} ${v.model}`}
        filters={[
          { label: "Statuses", options: ["Active", "In Maintenance", "Idle", "Inactive"], match: (v, s) => v.status === s },
          { label: "Types", options: [...new Set(vehicles.map((v) => v.type))], match: (v, t) => v.type === t },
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
          { key: "driver", header: "Driver", value: (v) => getDriver(v.driverId)?.name ?? "Unassigned" },
          { key: "odometerKm", header: "Odometer", value: (v) => `${formatNumber(v.odometerKm)} km` },
          { key: "status", header: "Status", render: (v) => <Badge status={v.status} />, value: (v) => v.status },
        ]}
      />
    </>
  );
}
