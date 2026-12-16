"use client";

import Link from "next/link";
import { Droplets, Fuel, IndianRupee, Plus, TrendingUp } from "lucide-react";
import { DataTable } from "@/components/data-table";
import { PageHeader, StatCard } from "@/components/ui";
import { fuelRecords, getDriver, getVehicle, vehicles } from "@/lib/data";
import { formatCurrency, formatDate, formatNumber } from "@/lib/utils";

export default function FuelRecordsPage() {
  const liters = fuelRecords.reduce((s, f) => s + f.liters, 0);
  const cost = fuelRecords.reduce((s, f) => s + f.liters * f.pricePerLiter, 0);
  return (
    <>
      <PageHeader
        title="Fuel Records"
        description="Track fuel purchases and consumption"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Fuel" }]}
        actions={<Link href="/fuel/new" className="btn-primary"><Plus className="h-4 w-4" /> Add Fuel Record</Link>}
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Entries (Dec)" value={fuelRecords.length} icon={Fuel} />
        <StatCard label="Total Liters" value={formatNumber(liters)} icon={Droplets} tone="violet" />
        <StatCard label="Total Cost" value={formatCurrency(cost)} icon={IndianRupee} tone="amber" />
        <StatCard label="Avg Price / L" value={formatCurrency(cost / liters)} icon={TrendingUp} tone="green" />
      </div>
      <DataTable
        rows={fuelRecords}
        exportName="fuel-records"
        rowHref={(f) => `/fuel/${f.id}`}
        searchText={(f) => `${f.id} ${f.station} ${getVehicle(f.vehicleId)?.registration} ${getDriver(f.driverId)?.name}`}
        searchPlaceholder="Search vehicle, driver, station…"
        filters={[
          { label: "Vehicles", options: vehicles.map((v) => v.registration), match: (f, r) => getVehicle(f.vehicleId)?.registration === r },
          { label: "Payment Modes", options: ["Fuel Card", "UPI", "Cash"], match: (f, m) => f.paymentMode === m },
        ]}
        columns={[
          { key: "id", header: "Record", render: (f) => <span className="font-medium text-slate-900">{f.id}</span>, value: (f) => f.id },
          { key: "date", header: "Date", value: (f) => formatDate(f.date) },
          { key: "vehicle", header: "Vehicle", value: (f) => getVehicle(f.vehicleId)?.registration ?? "" },
          { key: "driver", header: "Driver", value: (f) => getDriver(f.driverId)?.name ?? "" },
          { key: "liters", header: "Liters", value: (f) => `${f.liters} L` },
          { key: "price", header: "Price / L", value: (f) => `₹${f.pricePerLiter.toFixed(2)}` },
          { key: "total", header: "Total", value: (f) => formatCurrency(f.liters * f.pricePerLiter) },
          { key: "odometerKm", header: "Odometer", value: (f) => `${formatNumber(f.odometerKm)} km` },
          { key: "station", header: "Station" },
        ]}
      />
    </>
  );
}
