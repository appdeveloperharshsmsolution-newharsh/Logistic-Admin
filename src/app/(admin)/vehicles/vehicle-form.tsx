"use client";

import { FormSection, FormShell, Input, Select, Textarea } from "@/components/form";
import { drivers } from "@/lib/data";
import type { Vehicle } from "@/lib/types";

export function VehicleForm({ vehicle }: { vehicle?: Vehicle }) {
  const v = vehicle;
  return (
    <FormShell
      submitLabel={v ? "Update Vehicle" : "Add Vehicle"}
      cancelHref={v ? `/vehicles/${v.id}` : "/vehicles"}
      redirectTo={v ? `/vehicles/${v.id}` : "/vehicles"}
      successMessage={v ? "Vehicle updated" : "Vehicle added"}
    >
      <FormSection title="Basic Information">
        <Input label="Registration Number" name="registration" required defaultValue={v?.registration} placeholder="MH 12 AB 1234" />
        <Select label="Vehicle Type" name="type" required defaultValue={v?.type} options={["Tipper", "Container", "Box Truck", "Trailer", "Tanker", "Mini Truck", "Pickup"]} />
        <Input label="Make" name="make" required defaultValue={v?.make} placeholder="Tata" />
        <Input label="Model" name="model" required defaultValue={v?.model} placeholder="Signa 4825.TK" />
        <Input label="Manufacturing Year" name="year" type="number" required defaultValue={v?.year} min={1990} />
        <Input label="VIN / Chassis Number" name="vin" defaultValue={v?.vin} />
      </FormSection>
      <FormSection title="Specifications">
        <Input label="Load Capacity (tons)" name="capacityTons" type="number" step="0.1" required defaultValue={v?.capacityTons} />
        <Select label="Fuel Type" name="fuelType" required defaultValue={v?.fuelType} options={["Diesel", "Petrol", "CNG", "Electric"]} />
        <Input label="Odometer (km)" name="odometerKm" type="number" defaultValue={v?.odometerKm} />
        <Select label="Status" name="status" required defaultValue={v?.status ?? "Active"} options={["Active", "In Maintenance", "Idle", "Inactive"]} />
        <Select
          label="Assigned Driver"
          name="driverId"
          defaultValue={v?.driverId}
          placeholder="Unassigned"
          options={drivers.map((d) => ({ value: d.id, label: `${d.name} (${d.id})` }))}
        />
      </FormSection>
      <FormSection title="Compliance & Documents">
        <Input label="Insurance Expiry" name="insuranceExpiry" type="date" required defaultValue={v?.insuranceExpiry} />
        <Input label="Fitness Certificate Expiry" name="fitnessExpiry" type="date" defaultValue={v?.fitnessExpiry} />
        <Input label="RC Document" name="rc" type="file" />
        <Input label="Insurance Document" name="insuranceDoc" type="file" />
        <Textarea label="Notes" name="notes" placeholder="Any additional information" />
      </FormSection>
    </FormShell>
  );
}
