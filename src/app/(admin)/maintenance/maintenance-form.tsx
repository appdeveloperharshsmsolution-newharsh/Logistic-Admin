"use client";

import { FormSection, FormShell, Input, Select, Textarea, Toggle } from "@/components/form";
import { vehicles } from "@/lib/data";

export function MaintenanceForm({ vehicleId }: { vehicleId?: string }) {
  return (
    <FormShell submitLabel="Schedule" cancelHref="/maintenance" redirectTo="/maintenance" successMessage="Maintenance scheduled">
      <FormSection title="Service Details">
        <Select label="Vehicle" name="vehicleId" required defaultValue={vehicleId} options={vehicles.map((v) => ({ value: v.id, label: `${v.registration} · ${v.make} ${v.model}` }))} />
        <Select label="Service Type" name="type" required options={["Oil Change", "Brake Service", "Tyre Replacement", "Engine Overhaul", "Battery Check", "General Service", "Accident Repair", "Other"]} />
        <Input label="Scheduled Date" name="scheduledDate" type="date" required />
        <Input label="Current Odometer (km)" name="odometerKm" type="number" />
        <Textarea label="Description of Work" name="description" required />
      </FormSection>
      <FormSection title="Vendor & Cost">
        <Input label="Vendor / Workshop" name="vendor" required />
        <Input label="Vendor Contact" name="vendorPhone" type="tel" />
        <Input label="Estimated Cost (₹)" name="cost" type="number" />
        <Select label="Priority" name="priority" defaultValue="Normal" options={["Low", "Normal", "High", "Urgent"]} />
      </FormSection>
      <FormSection title="Recurrence & Reminders">
        <Select label="Repeat" name="repeat" defaultValue="None" options={["None", "Every 5,000 km", "Every 10,000 km", "Monthly", "Quarterly", "Yearly"]} />
        <Input label="Remind Before (days)" name="remindDays" type="number" defaultValue={3} />
        <Toggle label="Mark vehicle as In Maintenance on the scheduled date" name="blockVehicle" defaultChecked />
      </FormSection>
    </FormShell>
  );
}
