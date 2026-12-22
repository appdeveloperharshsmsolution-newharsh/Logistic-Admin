"use client";

import { useCallback, useEffect, useState } from "react";
import { CheckCircle2, IndianRupee, PackageSearch, RefreshCw, Truck } from "lucide-react";
import { DataTable } from "@/components/data-table";
import { Badge, PageHeader, StatCard } from "@/components/ui";
import { api, errorMessage, type Page } from "@/lib/api";
import type { Shipment, ShipmentSummary } from "@/lib/types";
import { formatCurrency, formatDateTime } from "@/lib/utils";

const STATUSES = ["Pending", "Picked Up", "In Transit", "Out for Delivery", "Delivered", "Cancelled"];

export default function ShipmentListingPage() {
  const [shipments, setShipments] = useState<Shipment[] | null>(null);
  const [summary, setSummary] = useState<ShipmentSummary | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const load = useCallback(() => {
    setLoading(true);
    // The table searches, filters and pages in the browser, so load the latest 500 shipments.
    Promise.all([api<Page<Shipment>>("/shipments?limit=500"), api<ShipmentSummary>("/shipments/stats/summary")])
      .then(([list, stats]) => {
        setShipments(list.data);
        setSummary(stats);
        setError("");
      })
      .catch((e) => setError(errorMessage(e)))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
    const id = setInterval(load, 30_000); // new bookings from the app appear without a reload
    return () => clearInterval(id);
  }, [load]);

  const stat = (n?: number) => (summary ? n : "…");

  return (
    <>
      <PageHeader
        title="Shipments"
        description="Parcels booked by customers in the LogiX mobile app"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Shipments" }]}
        actions={
          <button type="button" className="btn-secondary" onClick={load} disabled={loading}>
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
        }
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Waiting for a Driver" value={stat(summary?.unassigned)} icon={PackageSearch} tone="amber" />
        <StatCard label="Active" value={stat(summary?.active)} icon={Truck} tone="blue" />
        <StatCard label="Delivered Today" value={stat(summary?.deliveredToday)} icon={CheckCircle2} tone="green" />
        <StatCard label="Booked Today" value={summary ? formatCurrency(summary.revenueToday) : "…"} icon={IndianRupee} tone="violet" />
      </div>
      {error && !shipments ? (
        <p role="alert" className="card px-5 py-4 text-sm text-red-700">Could not load shipments: {error}</p>
      ) : !shipments ? (
        <p className="card px-5 py-8 text-center text-sm text-slate-500">Loading shipments…</p>
      ) : (
        <DataTable
          rows={shipments}
          exportName="shipments"
          rowHref={(s) => `/shipments/${s.id}`}
          searchPlaceholder="Search ID, customer, phone, city, driver…"
          searchText={(s) => `${s.id} ${s.customerName} ${s.customerPhone} ${s.fromCity} ${s.toCity} ${s.driverName ?? ""}`}
          filters={[
            { label: "Statuses", options: STATUSES, match: (s, v) => s.status === v },
            { label: "Vehicles", options: ["Bike", "Mini Truck", "Truck"], match: (s, v) => s.vehicleType === v },
            { label: "Drivers", options: ["Unassigned", "Assigned"], match: (s, v) => (v === "Unassigned" ? !s.driverId : !!s.driverId) },
          ]}
          columns={[
            {
              key: "id",
              header: "Shipment",
              render: (s) => (
                <div>
                  <p className="font-medium text-slate-900">{s.id}{s.express && <span className="ml-1.5 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700">EXPRESS</span>}</p>
                  <p className="text-xs text-slate-500">{formatDateTime(s.createdAt)}</p>
                </div>
              ),
              value: (s) => s.id,
            },
            {
              key: "customer",
              header: "Customer",
              render: (s) => (
                <div>
                  <p className="text-slate-900">{s.customerName}</p>
                  <p className="text-xs text-slate-500">{s.customerPhone}</p>
                </div>
              ),
              value: (s) => `${s.customerName} (${s.customerPhone})`,
            },
            { key: "route", header: "Route", value: (s) => `${s.fromCity} → ${s.toCity}` },
            { key: "package", header: "Package", value: (s) => `${s.packageType} · ${s.weightKg} kg · ${s.vehicleType}` },
            { key: "driver", header: "Driver", value: (s) => s.driverName ?? "Unassigned" },
            { key: "price", header: "Price", value: (s) => formatCurrency(s.price) },
            { key: "payment", header: "Payment", value: (s) => s.paymentMethod },
            { key: "status", header: "Status", render: (s) => <Badge status={s.status} />, value: (s) => s.status },
          ]}
        />
      )}
    </>
  );
}
