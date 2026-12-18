"use client";

import { FormSection, FormShell, Input, Select, Textarea } from "@/components/form";
import { api } from "@/lib/api";
import type { Driver, Vehicle } from "@/lib/types";

/** File inputs on this form, and the document kind each is stored as. */
const DOCUMENTS = { rc: "RC", insuranceDoc: "Insurance" } as const;

export function VehicleForm({ vehicle, drivers }: { vehicle?: Vehicle; drivers: Pick<Driver, "id" | "name">[] }) {
  const v = vehicle;

  const save = async (form: Record<string, FormDataEntryValue>) => {
    const files: [string, File][] = [];
    const data: Record<string, FormDataEntryValue> = {};
    for (const [k, value] of Object.entries(form)) {
      if (k in DOCUMENTS) {
        if (value instanceof File && value.size > 0) files.push([DOCUMENTS[k as keyof typeof DOCUMENTS], value]);
      } else data[k] = value;
    }

    const saved = await api<Vehicle>(v ? `/vehicles/${v.id}` : "/vehicles", { method: v ? "PUT" : "POST", body: data });

    for (const [kind, file] of files) {
      const fd = new FormData();
      fd.set("entityType", "vehicles");
      fd.set("entityId", saved.id);
      fd.set("kind", kind);
      fd.set("file", file);
      try {
        await api("/documents", { body: fd });
      } catch (e) {
        // The vehicle itself is saved; say which upload failed so it can be retried from the edit page.
        throw new Error(`Vehicle saved, but the ${kind} document was not uploaded: ${e instanceof Error ? e.message : e}`);
      }
    }
    return `/vehicles/${saved.id}`;
  };

  return (
    <FormShell
      submitLabel={v ? "Update Vehicle" : "Add Vehicle"}
      cancelHref={v ? `/vehicles/${v.id}` : "/vehicles"}
      successMessage={v ? "Vehicle updated" : "Vehicle added"}
      onSubmit={save}
    >
      <FormSection title="Basic Information">
        <Input label="Registration Number" name="registration" required defaultValue={v?.registration} placeholder="MH 12 AB 1234" />
        <Select label="Vehicle Type" name="type" required defaultValue={v?.type} options={["Tipper", "Container", "Box Truck", "Trailer", "Tanker", "Mini Truck", "Pickup"]} />
        <Input label="Make" name="make" required defaultValue={v?.make} placeholder="Tata" />
        <Input label="Model" name="model" required defaultValue={v?.model} placeholder="Signa 4825.TK" />
        <Input label="Manufacturing Year" name="year" type="number" required defaultValue={v?.year} min={1990} />
        <Input label="VIN / Chassis Number" name="vin" defaultValue={v?.vin ?? undefined} />
      </FormSection>
      <FormSection title="Specifications">
        <Input label="Load Capacity (tons)" name="capacityTons" type="number" step="0.01" required defaultValue={v?.capacityTons} />
        <Select label="Fuel Type" name="fuelType" required defaultValue={v?.fuelType} options={["Diesel", "Petrol", "CNG", "Electric"]} />
        <Input label="Odometer (km)" name="odometerKm" type="number" step="0.1" min={0} defaultValue={v?.odometerKm} />
        <Select label="Status" name="status" required defaultValue={v?.status ?? "Active"} options={["Active", "In Maintenance", "Idle", "Inactive"]} />
        <AssignedDriver current={v?.driverId ?? undefined} drivers={drivers} />
      </FormSection>
      <FormSection title="Compliance & Documents">
        <Input label="Insurance Expiry" name="insuranceExpiry" type="date" required defaultValue={v?.insuranceExpiry} />
        <Input label="Fitness Certificate Expiry" name="fitnessExpiry" type="date" defaultValue={v?.fitnessExpiry ?? undefined} />
        <Input label="RC Document" name="rc" type="file" hint="PDF, PNG, JPG or WEBP, up to 10 MB" />
        <Input label="Insurance Document" name="insuranceDoc" type="file" hint="PDF, PNG, JPG or WEBP, up to 10 MB" />
        <Textarea label="Notes" name="notes" defaultValue={v?.notes ?? undefined} placeholder="Any additional information" />
      </FormSection>
    </FormShell>
  );
}

/** A plain select, so "Unassigned" can be chosen again to take the driver off this vehicle. */
function AssignedDriver({ current, drivers }: { current?: string; drivers: Pick<Driver, "id" | "name">[] }) {
  return (
    <div>
      <label htmlFor="driverId" className="label">Assigned Driver</label>
      <select id="driverId" name="driverId" defaultValue={current ?? ""} className="input">
        <option value="">Unassigned</option>
        {drivers.map((d) => (
          <option key={d.id} value={d.id}>{d.name} ({d.id})</option>
        ))}
      </select>
      <p className="mt-1 text-xs text-slate-500">A driver assigned here is taken off any other vehicle.</p>
    </div>
  );
}
