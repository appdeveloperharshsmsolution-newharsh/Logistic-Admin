"use client";

import { useState } from "react";
import { GripVertical, MapPin, Plus, Trash2 } from "lucide-react";
import { FormSection, FormShell, Input, Toggle } from "@/components/form";
import { Card } from "@/components/ui";
import type { Route } from "@/lib/types";

export function RouteForm({ route }: { route?: Route }) {
  const [stops, setStops] = useState<string[]>(route?.stops ?? []);
  const [origin, setOrigin] = useState(route?.origin ?? "");
  const [destination, setDestination] = useState(route?.destination ?? "");

  return (
    <div className="grid gap-6 xl:grid-cols-3">
      <div className="xl:col-span-2">
        <FormShell
          submitLabel={route ? "Save Changes" : "Create Route"}
          cancelHref="/routes"
          redirectTo="/routes"
          successMessage={route ? "Route updated" : "Route created"}
        >
          <FormSection title="Route Details">
            <Input label="Route Name" name="name" required defaultValue={route?.name} full placeholder="e.g. Pune → Mumbai Express" />
            <div>
              <label className="label" htmlFor="origin">Origin <span className="text-red-500">*</span></label>
              <input id="origin" name="origin" required className="input" value={origin} onChange={(e) => setOrigin(e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="destination">Destination <span className="text-red-500">*</span></label>
              <input id="destination" name="destination" required className="input" value={destination} onChange={(e) => setDestination(e.target.value)} />
            </div>
            <Input label="Distance (km)" name="distanceKm" type="number" required defaultValue={route?.distanceKm} />
            <Input label="Estimated Time (hours)" name="estHours" type="number" step="0.5" required defaultValue={route?.estHours} />
            <Input label="Toll Estimate (₹)" name="tollCost" type="number" defaultValue={route?.tollCost} />
            <Toggle label="Active" name="active" defaultChecked={route?.active ?? true} description="Inactive routes can't be selected for new trips" />
          </FormSection>

          <section className="card">
            <header className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
              <h2 className="text-sm font-semibold text-slate-900">Intermediate Stops</h2>
              <button type="button" className="btn-secondary py-1.5 text-xs" onClick={() => setStops([...stops, ""])}>
                <Plus className="h-3.5 w-3.5" /> Add Stop
              </button>
            </header>
            <div className="space-y-3 p-5">
              {stops.length === 0 && <p className="text-sm text-slate-500">No intermediate stops. This is a direct route.</p>}
              {stops.map((s, i) => (
                <div key={i} className="flex items-center gap-2">
                  <GripVertical className="h-4 w-4 text-slate-300" />
                  <span className="w-6 text-xs text-slate-500">{i + 1}.</span>
                  <input
                    name={`stop_${i}`}
                    className="input"
                    value={s}
                    placeholder="City / landmark"
                    onChange={(e) => setStops(stops.map((x, j) => (j === i ? e.target.value : x)))}
                  />
                  <button type="button" className="btn-ghost text-red-600" onClick={() => setStops(stops.filter((_, j) => j !== i))} aria-label="Remove stop">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        </FormShell>
      </div>
      <Card title="Route Preview" className="h-fit">
        <ol className="space-y-4 text-sm">
          <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-emerald-500" />{origin || <span className="text-slate-400">Origin</span>}</li>
          {stops.filter(Boolean).map((s, i) => (
            <li key={i} className="flex items-center gap-3 pl-1"><span className="h-2 w-2 rounded-full bg-slate-300" /><span className="text-slate-600">{s}</span></li>
          ))}
          <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-red-500" />{destination || <span className="text-slate-400">Destination</span>}</li>
        </ol>
      </Card>
    </div>
  );
}
