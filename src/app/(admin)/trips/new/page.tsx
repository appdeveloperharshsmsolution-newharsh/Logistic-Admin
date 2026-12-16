"use client";

import { useState } from "react";
import { Clock, MapPin, Route as RouteIcon } from "lucide-react";
import { FormSection, FormShell, Input, Select, Textarea } from "@/components/form";
import { Card, PageHeader } from "@/components/ui";
import { drivers, getRoute, routes, vehicles } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export default function CreateTripPage() {
  const [routeId, setRouteId] = useState("");
  const route = getRoute(routeId);
  const availableVehicles = vehicles.filter((v) => v.status === "Active" || v.status === "Idle");
  const availableDrivers = drivers.filter((d) => d.status === "Available" || d.status === "Off Duty");

  return (
    <>
      <PageHeader title="Create Trip" description="Plan a new trip and assign resources" breadcrumbs={[{ label: "Trips", href: "/trips" }, { label: "Create Trip" }]} />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <FormShell submitLabel="Create Trip" cancelHref="/trips" redirectTo="/trips" successMessage="Trip created">
            <FormSection title="Customer & Cargo">
              <Input label="Customer" name="customer" required placeholder="Company name" />
              <Input label="Customer Contact" name="contact" type="tel" />
              <Input label="Cargo Description" name="cargo" required />
              <Input label="Weight (tons)" name="weightTons" type="number" step="0.1" required />
              <Input label="E-way Bill No." name="ewayBill" />
              <Input label="Freight Amount (₹)" name="freight" type="number" required />
            </FormSection>
            <FormSection title="Route & Schedule">
              <div className="sm:col-span-2">
                <label className="label" htmlFor="routeId">Route <span className="text-red-500">*</span></label>
                <select id="routeId" name="routeId" required className="input" value={routeId} onChange={(e) => setRouteId(e.target.value)}>
                  <option value="" disabled>Select a route…</option>
                  {routes.filter((r) => r.active).map((r) => <option key={r.id} value={r.id}>{r.name} ({r.distanceKm} km)</option>)}
                </select>
              </div>
              <Input label="Start Date & Time" name="start" type="datetime-local" required />
              <Input label="Expected Delivery" name="end" type="datetime-local" required />
            </FormSection>
            <FormSection title="Assignment">
              <Select label="Vehicle" name="vehicleId" required options={availableVehicles.map((v) => ({ value: v.id, label: `${v.registration} · ${v.type} · ${v.capacityTons}t` }))} />
              <Select label="Driver" name="driverId" required options={availableDrivers.map((d) => ({ value: d.id, label: `${d.name} (${d.status})` }))} />
              <Textarea label="Instructions for Driver" name="notes" />
            </FormSection>
          </FormShell>
        </div>
        <div>
          <Card title="Route Summary" className="sticky top-24">
            {route ? (
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 text-emerald-500" /><div><p className="text-xs text-slate-500">Origin</p><p className="font-medium">{route.origin}</p></div></div>
                {route.stops.map((s) => (
                  <div key={s} className="flex items-start gap-3 pl-1"><span className="mt-1.5 h-2 w-2 rounded-full bg-slate-300" /><p className="text-slate-600">{s}</p></div>
                ))}
                <div className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 text-red-500" /><div><p className="text-xs text-slate-500">Destination</p><p className="font-medium">{route.destination}</p></div></div>
                <div className="grid grid-cols-3 gap-2 border-t border-slate-100 pt-4 text-center">
                  <div><RouteIcon className="mx-auto h-4 w-4 text-slate-400" /><p className="mt-1 font-semibold">{route.distanceKm} km</p></div>
                  <div><Clock className="mx-auto h-4 w-4 text-slate-400" /><p className="mt-1 font-semibold">{route.estHours} h</p></div>
                  <div><span className="text-xs text-slate-400">Toll</span><p className="mt-1 font-semibold">{formatCurrency(route.tollCost)}</p></div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-500">Select a route to see distance, stops and toll estimate.</p>
            )}
          </Card>
        </div>
      </div>
    </>
  );
}
