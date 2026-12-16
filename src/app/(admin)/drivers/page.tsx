"use client";

import Link from "next/link";
import { Plus, Star, UserRound, UserCheck, Navigation, UserX } from "lucide-react";
import { DataTable } from "@/components/data-table";
import { Badge, PageHeader, StatCard } from "@/components/ui";
import { drivers, getVehicle } from "@/lib/data";
import { formatDate } from "@/lib/utils";

export default function DriverListingPage() {
  const count = (s: string) => drivers.filter((d) => d.status === s).length;
  return (
    <>
      <PageHeader
        title="Drivers"
        description="Manage drivers, licences and assignments"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Drivers" }]}
        actions={<Link href="/drivers/new" className="btn-primary"><Plus className="h-4 w-4" /> Add Driver</Link>}
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Drivers" value={drivers.length} icon={UserRound} />
        <StatCard label="Available" value={count("Available")} icon={UserCheck} tone="green" />
        <StatCard label="On Trip" value={count("On Trip")} icon={Navigation} tone="violet" />
        <StatCard label="Off Duty / Suspended" value={count("Off Duty") + count("Suspended")} icon={UserX} tone="slate" />
      </div>
      <DataTable
        rows={drivers}
        exportName="drivers"
        rowHref={(d) => `/drivers/${d.id}`}
        searchPlaceholder="Search name, phone, licence…"
        searchText={(d) => `${d.id} ${d.name} ${d.phone} ${d.licenseNo}`}
        filters={[{ label: "Statuses", options: ["Available", "On Trip", "Off Duty", "Suspended"], match: (d, s) => d.status === s }]}
        columns={[
          {
            key: "name",
            header: "Driver",
            value: (d) => d.name,
            render: (d) => (
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700">
                  {d.name.split(" ").map((p) => p[0]).join("")}
                </span>
                <div>
                  <p className="font-medium text-slate-900">{d.name}</p>
                  <p className="text-xs text-slate-500">{d.id}</p>
                </div>
              </div>
            ),
          },
          { key: "phone", header: "Phone" },
          { key: "licenseNo", header: "Licence No." },
          { key: "licenseExpiry", header: "Licence Expiry", value: (d) => formatDate(d.licenseExpiry) },
          { key: "vehicle", header: "Vehicle", value: (d) => getVehicle(d.vehicleId)?.registration ?? "—" },
          {
            key: "rating",
            header: "Rating",
            value: (d) => d.rating,
            render: (d) => (
              <span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />{d.rating}</span>
            ),
          },
          { key: "status", header: "Status", value: (d) => d.status, render: (d) => <Badge status={d.status} /> },
        ]}
      />
    </>
  );
}
