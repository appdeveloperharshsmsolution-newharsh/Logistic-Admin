"use client";

import { useState } from "react";
import { FormSection, FormShell, Input, Select, Textarea } from "@/components/form";
import { PageHeader } from "@/components/ui";
import { drivers, vehicles } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export default function AddFuelRecordPage() {
  const [liters, setLiters] = useState(0);
  const [price, setPrice] = useState(90);

  return (
    <>
      <PageHeader title="Add Fuel Record" breadcrumbs={[{ label: "Fuel", href: "/fuel" }, { label: "Add Fuel Record" }]} />
      <FormShell submitLabel="Save Record" cancelHref="/fuel" redirectTo="/fuel" successMessage="Fuel record saved">
        <FormSection title="Fill-up Details">
          <Select label="Vehicle" name="vehicleId" required options={vehicles.filter((v) => v.fuelType !== "Electric").map((v) => ({ value: v.id, label: `${v.registration} · ${v.fuelType}` }))} />
          <Select label="Driver" name="driverId" required options={drivers.map((d) => ({ value: d.id, label: d.name }))} />
          <Input label="Date" name="date" type="date" required defaultValue="2026-12-16" />
          <Input label="Odometer Reading (km)" name="odometerKm" type="number" required />
          <div>
            <label className="label" htmlFor="liters">Quantity (liters) <span className="text-red-500">*</span></label>
            <input id="liters" name="liters" type="number" step="0.01" required className="input" onChange={(e) => setLiters(Number(e.target.value))} />
          </div>
          <div>
            <label className="label" htmlFor="price">Price per Liter (₹) <span className="text-red-500">*</span></label>
            <input id="price" name="pricePerLiter" type="number" step="0.01" required className="input" value={price} onChange={(e) => setPrice(Number(e.target.value))} />
          </div>
          <div className="rounded-lg bg-slate-50 p-4 sm:col-span-2">
            <p className="text-xs uppercase tracking-wide text-slate-500">Total Amount</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900">{formatCurrency(liters * price)}</p>
          </div>
        </FormSection>
        <FormSection title="Payment">
          <Input label="Fuel Station" name="station" required />
          <Select label="Payment Mode" name="paymentMode" required options={["Fuel Card", "UPI", "Cash", "Credit"]} />
          <Input label="Receipt / Bill" name="receipt" type="file" />
          <Input label="Bill Number" name="billNo" />
          <Textarea label="Notes" name="notes" />
        </FormSection>
      </FormShell>
    </>
  );
}
