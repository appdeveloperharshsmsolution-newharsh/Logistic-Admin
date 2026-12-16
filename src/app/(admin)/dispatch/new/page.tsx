"use client";

import { useState } from "react";
import { Check, Star } from "lucide-react";
import { FormSection, FormShell, Input, Select, Textarea } from "@/components/form";
import { Badge, Card, PageHeader } from "@/components/ui";
import { drivers, trips, vehicles } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function CreateDispatchPage() {
  const [vehicleId, setVehicleId] = useState("");
  const [driverId, setDriverId] = useState("");
  const openTrips = trips.filter((t) => t.status === "Scheduled");
  const pickable = vehicles.filter((v) => v.status !== "Inactive");

  return (
    <>
      <PageHeader title="Create Dispatch / Assignment" description="Pick a vehicle and driver for the load" breadcrumbs={[{ label: "Dispatch", href: "/dispatch" }, { label: "New Assignment" }]} />
      <FormShell submitLabel="Confirm Dispatch" cancelHref="/dispatch" redirectTo="/dispatch" successMessage="Dispatch assigned">
        <FormSection title="Load">
          <Select label="Trip" name="tripId" options={openTrips.map((t) => ({ value: t.id, label: `${t.id} · ${t.customer} · ${t.cargo}` }))} placeholder="Select a scheduled trip (optional)" />
          <Input label="Scheduled Dispatch Time" name="scheduledAt" type="datetime-local" required />
          <Select label="Priority" name="priority" required defaultValue="Normal" options={["Low", "Normal", "High", "Urgent"]} />
          <Input label="Loading Dock / Point" name="dock" />
          <Textarea label="Dispatch Notes" name="notes" />
        </FormSection>

        <input type="hidden" name="vehicleId" value={vehicleId} />
        <input type="hidden" name="driverId" value={driverId} />

        <div className="grid gap-6 xl:grid-cols-2">
          <Card title="Select Vehicle" bodyClassName="p-0">
            <ul className="max-h-96 divide-y divide-slate-100 overflow-y-auto">
              {pickable.map((v) => {
                const disabled = v.status === "In Maintenance";
                return (
                  <li key={v.id}>
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => setVehicleId(v.id)}
                      className={cn("flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50", vehicleId === v.id && "bg-brand-50")}
                    >
                      <span className={cn("flex h-5 w-5 items-center justify-center rounded-full border", vehicleId === v.id ? "border-brand-600 bg-brand-600 text-white" : "border-slate-300")}>
                        {vehicleId === v.id && <Check className="h-3 w-3" />}
                      </span>
                      <span className="flex-1">
                        <span className="block text-sm font-medium text-slate-900">{v.registration}</span>
                        <span className="block text-xs text-slate-500">{v.type} · {v.capacityTons}t · {v.fuelType}</span>
                      </span>
                      <Badge status={v.status} />
                    </button>
                  </li>
                );
              })}
            </ul>
          </Card>
          <Card title="Select Driver" bodyClassName="p-0">
            <ul className="max-h-96 divide-y divide-slate-100 overflow-y-auto">
              {drivers.map((d) => {
                const disabled = d.status === "Suspended";
                return (
                  <li key={d.id}>
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => setDriverId(d.id)}
                      className={cn("flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50", driverId === d.id && "bg-brand-50")}
                    >
                      <span className={cn("flex h-5 w-5 items-center justify-center rounded-full border", driverId === d.id ? "border-brand-600 bg-brand-600 text-white" : "border-slate-300")}>
                        {driverId === d.id && <Check className="h-3 w-3" />}
                      </span>
                      <span className="flex-1">
                        <span className="block text-sm font-medium text-slate-900">{d.name}</span>
                        <span className="flex items-center gap-1 text-xs text-slate-500">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" /> {d.rating} · {d.experienceYears} yrs
                        </span>
                      </span>
                      <Badge status={d.status} />
                    </button>
                  </li>
                );
              })}
            </ul>
          </Card>
        </div>
      </FormShell>
    </>
  );
}
