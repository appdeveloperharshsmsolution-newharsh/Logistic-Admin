"use client";

import { FormSection, FormShell, Input, Select, Textarea } from "@/components/form";
import { drivers, trips, vehicles } from "@/lib/data";
import type { Expense } from "@/lib/types";

export const expenseCategories = ["Toll", "Driver Allowance", "Repairs", "Parking", "Loading/Unloading", "Permits", "Office", "Insurance", "Other"];

export function ExpenseForm({ expense, tripId }: { expense?: Expense; tripId?: string }) {
  const e = expense;
  const trip = trips.find((t) => t.id === (e?.tripId ?? tripId));
  return (
    <FormShell submitLabel={e ? "Update Expense" : "Add Expense"} cancelHref="/expenses" redirectTo="/expenses" successMessage={e ? "Expense updated" : "Expense added"}>
      <FormSection title="Expense Details">
        <Select label="Category" name="category" required defaultValue={e?.category} options={expenseCategories} />
        <Input label="Amount (₹)" name="amount" type="number" required defaultValue={e?.amount} />
        <Input label="Date" name="date" type="date" required defaultValue={e?.date ?? "2026-12-16"} />
        <Select label="Paid By" name="paidBy" required defaultValue={e?.paidBy} options={["Admin", ...drivers.map((d) => d.name)]} />
        <Textarea label="Description" name="description" required defaultValue={e?.description} />
      </FormSection>
      <FormSection title="Link to" description="Optional: attach this expense to a vehicle and/or trip">
        <Select label="Vehicle" name="vehicleId" defaultValue={e?.vehicleId ?? trip?.vehicleId} placeholder="None" options={vehicles.map((v) => ({ value: v.id, label: v.registration }))} />
        <Select label="Trip" name="tripId" defaultValue={trip?.id} placeholder="None" options={trips.map((t) => ({ value: t.id, label: `${t.id} · ${t.customer}` }))} />
        <Input label="Receipt" name="receipt" type="file" />
        <Select label="Approval Status" name="status" defaultValue={e?.status ?? "Pending"} options={["Pending", "Approved", "Rejected"]} />
      </FormSection>
    </FormShell>
  );
}
