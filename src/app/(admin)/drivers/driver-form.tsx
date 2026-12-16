"use client";

import { FormSection, FormShell, Input, Select, Textarea } from "@/components/form";
import { vehicles } from "@/lib/data";
import type { Driver } from "@/lib/types";

export function DriverForm({ driver }: { driver?: Driver }) {
  const d = driver;
  return (
    <FormShell
      submitLabel={d ? "Update Driver" : "Add Driver"}
      cancelHref={d ? `/drivers/${d.id}` : "/drivers"}
      redirectTo={d ? `/drivers/${d.id}` : "/drivers"}
      successMessage={d ? "Driver updated" : "Driver added"}
    >
      <FormSection title="Personal Details">
        <Input label="Full Name" name="name" required defaultValue={d?.name} />
        <Input label="Phone" name="phone" type="tel" required defaultValue={d?.phone} placeholder="+91" />
        <Input label="Email" name="email" type="email" defaultValue={d?.email} />
        <Input label="Date of Joining" name="joinedOn" type="date" defaultValue={d?.joinedOn} />
        <Textarea label="Address" name="address" defaultValue={d?.address} rows={2} />
        <Input label="Photo" name="photo" type="file" />
        <Input label="ID Proof (Aadhaar / PAN)" name="idProof" type="file" />
      </FormSection>
      <FormSection title="Licence & Experience">
        <Input label="Driving Licence Number" name="licenseNo" required defaultValue={d?.licenseNo} />
        <Input label="Licence Expiry" name="licenseExpiry" type="date" required defaultValue={d?.licenseExpiry} />
        <Select label="Licence Type" name="licenseType" defaultValue="HMV" options={["LMV", "HMV", "HGMV", "HPMV"]} />
        <Input label="Experience (years)" name="experienceYears" type="number" min={0} defaultValue={d?.experienceYears} />
        <Input label="Licence Copy" name="licenseDoc" type="file" />
      </FormSection>
      <FormSection title="Assignment">
        <Select label="Status" name="status" required defaultValue={d?.status ?? "Available"} options={["Available", "On Trip", "Off Duty", "Suspended"]} />
        <Select
          label="Assigned Vehicle"
          name="vehicleId"
          defaultValue={d?.vehicleId}
          placeholder="Unassigned"
          options={vehicles.map((v) => ({ value: v.id, label: `${v.registration} · ${v.type}` }))}
        />
        <Input label="Emergency Contact Name" name="emergencyName" />
        <Input label="Emergency Contact Phone" name="emergencyPhone" type="tel" />
      </FormSection>
    </FormShell>
  );
}
