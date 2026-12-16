"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { FormSection, FormShell, Input, Select, Textarea } from "@/components/form";
import { getRoute, trips } from "@/lib/data";
import type { InvoiceItem } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export function InvoiceEditor({ tripId }: { tripId?: string }) {
  const trip = trips.find((t) => t.id === tripId);
  const [items, setItems] = useState<InvoiceItem[]>(
    trip ? [{ description: `Freight – ${getRoute(trip.routeId)?.name} (${trip.id})`, qty: 1, rate: trip.freight }] : [{ description: "", qty: 1, rate: 0 }],
  );
  const [taxPct, setTaxPct] = useState(12);
  const [discount, setDiscount] = useState(0);

  const subtotal = items.reduce((s, i) => s + i.qty * i.rate, 0);
  const tax = Math.round(((subtotal - discount) * taxPct) / 100);
  const total = subtotal - discount + tax;

  const update = (idx: number, patch: Partial<InvoiceItem>) => setItems(items.map((it, i) => (i === idx ? { ...it, ...patch } : it)));

  return (
    <FormShell submitLabel="Save & Send Invoice" cancelHref="/invoices" redirectTo="/invoices" successMessage="Invoice created">
      <FormSection title="Bill To">
        <Input label="Customer" name="customer" required defaultValue={trip?.customer} />
        <Input label="Billing Email" name="customerEmail" type="email" required />
        <Input label="GSTIN" name="gstin" placeholder="27AAAAA0000A1Z5" />
        <Select label="Linked Trip" name="tripId" defaultValue={trip?.id} placeholder="None" options={trips.map((t) => ({ value: t.id, label: `${t.id} · ${t.customer}` }))} />
        <Input label="Issue Date" name="issueDate" type="date" required defaultValue="2026-12-16" />
        <Input label="Due Date" name="dueDate" type="date" required defaultValue="2026-12-31" />
      </FormSection>

      <section className="card">
        <header className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">Line Items</h2>
          <button type="button" className="btn-secondary py-1.5 text-xs" onClick={() => setItems([...items, { description: "", qty: 1, rate: 0 }])}>
            <Plus className="h-3.5 w-3.5" /> Add Item
          </button>
        </header>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-slate-50"><tr><th className="th w-1/2">Description</th><th className="th">Qty</th><th className="th">Rate (₹)</th><th className="th text-right">Amount</th><th className="th" /></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {items.map((it, i) => (
                <tr key={i}>
                  <td className="px-4 py-2"><input className="input" required value={it.description} onChange={(e) => update(i, { description: e.target.value })} placeholder="Service description" /></td>
                  <td className="px-4 py-2"><input className="input w-20" type="number" min={1} value={it.qty} onChange={(e) => update(i, { qty: Number(e.target.value) })} /></td>
                  <td className="px-4 py-2"><input className="input w-32" type="number" min={0} value={it.rate} onChange={(e) => update(i, { rate: Number(e.target.value) })} /></td>
                  <td className="px-4 py-2 text-right text-sm font-medium">{formatCurrency(it.qty * it.rate)}</td>
                  <td className="px-4 py-2">
                    <button type="button" className="btn-ghost text-red-600" disabled={items.length === 1} onClick={() => setItems(items.filter((_, j) => j !== i))} aria-label="Remove item">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <input type="hidden" name="items" value={JSON.stringify(items)} />
        <div className="flex justify-end border-t border-slate-100 p-5">
          <dl className="w-full max-w-xs space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-slate-500">Subtotal</dt><dd>{formatCurrency(subtotal)}</dd></div>
            <div className="flex items-center justify-between"><dt className="text-slate-500">Discount (₹)</dt><dd><input name="discount" type="number" min={0} className="input w-28 py-1 text-right" value={discount} onChange={(e) => setDiscount(Number(e.target.value))} /></dd></div>
            <div className="flex items-center justify-between">
              <dt className="text-slate-500">GST</dt>
              <dd>
                <select name="taxPct" className="input w-28 py-1" value={taxPct} onChange={(e) => setTaxPct(Number(e.target.value))}>
                  {[0, 5, 12, 18].map((p) => <option key={p} value={p}>{p}%</option>)}
                </select>
              </dd>
            </div>
            <div className="flex justify-between"><dt className="text-slate-500">Tax</dt><dd>{formatCurrency(tax)}</dd></div>
            <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-semibold"><dt>Total</dt><dd>{formatCurrency(total)}</dd></div>
          </dl>
        </div>
      </section>

      <FormSection title="Notes & Terms">
        <Textarea label="Notes to Customer" name="notes" defaultValue="Thank you for your business." />
        <Textarea label="Payment Terms" name="terms" defaultValue="Payment due within 15 days. Bank: HDFC Bank, A/C 50200012345678, IFSC HDFC0001234." />
      </FormSection>
    </FormShell>
  );
}
