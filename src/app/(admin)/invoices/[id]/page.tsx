import Link from "next/link";
import { notFound } from "next/navigation";
import { CreditCard, Send, Truck } from "lucide-react";
import { Badge, Card, PageHeader } from "@/components/ui";
import { getInvoice, invoiceTotals, payments } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { PrintButton } from "./print-button";

export const metadata = { title: "Invoice" };

export default async function ViewInvoicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const inv = getInvoice(id);
  if (!inv) notFound();
  const t = invoiceTotals(inv);
  const invPayments = payments.filter((p) => p.invoiceId === id);

  return (
    <>
      <PageHeader
        title={inv.id}
        description={`${inv.customer} · Due ${formatDate(inv.dueDate)}`}
        breadcrumbs={[{ label: "Invoices", href: "/invoices" }, { label: inv.id }]}
        actions={
          <>
            <Badge status={inv.status} />
            <PrintButton />
            {inv.status === "Draft" && <button className="btn-secondary"><Send className="h-4 w-4" /> Send</button>}
            {t.balance > 0 && <button className="btn-primary"><CreditCard className="h-4 w-4" /> Record Payment</button>}
          </>
        }
      />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="card p-8 xl:col-span-2 print:border-0 print:shadow-none">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600 text-white"><Truck className="h-5 w-5" /></span>
              <div>
                <p className="text-lg font-semibold text-slate-900">FleetFlow Logistics Pvt. Ltd.</p>
                <p className="text-xs text-slate-500">Baner Road, Pune 411045 · GSTIN 27AABCF1234M1Z2</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-semibold uppercase tracking-wide text-slate-300">Invoice</p>
              <p className="text-sm font-medium text-slate-900">{inv.id}</p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <div><p className="text-xs uppercase tracking-wide text-slate-500">Bill To</p><p className="mt-1 text-sm font-medium text-slate-900">{inv.customer}</p><p className="text-sm text-slate-500">{inv.customerEmail}</p></div>
            <div><p className="text-xs uppercase tracking-wide text-slate-500">Issue Date</p><p className="mt-1 text-sm">{formatDate(inv.issueDate)}</p></div>
            <div><p className="text-xs uppercase tracking-wide text-slate-500">Due Date</p><p className="mt-1 text-sm">{formatDate(inv.dueDate)}</p></div>
          </div>

          <table className="mt-8 min-w-full">
            <thead className="border-b border-slate-200"><tr><th className="th pl-0">Description</th><th className="th text-right">Qty</th><th className="th text-right">Rate</th><th className="th pr-0 text-right">Amount</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {inv.items.map((it, i) => (
                <tr key={i}>
                  <td className="td pl-0">{it.description}</td>
                  <td className="td text-right">{it.qty}</td>
                  <td className="td text-right">{formatCurrency(it.rate)}</td>
                  <td className="td pr-0 text-right">{formatCurrency(it.qty * it.rate)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-6 flex justify-end">
            <dl className="w-full max-w-xs space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-slate-500">Subtotal</dt><dd>{formatCurrency(t.subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">GST ({inv.taxPct}%)</dt><dd>{formatCurrency(t.tax)}</dd></div>
              <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-semibold"><dt>Total</dt><dd>{formatCurrency(t.total)}</dd></div>
              <div className="flex justify-between text-emerald-600"><dt>Paid</dt><dd>− {formatCurrency(inv.paid)}</dd></div>
              <div className="flex justify-between font-semibold"><dt>Balance Due</dt><dd>{formatCurrency(t.balance)}</dd></div>
            </dl>
          </div>
          <p className="mt-10 border-t border-slate-100 pt-4 text-xs text-slate-500">Payment due within 15 days. Bank: HDFC Bank, A/C 50200012345678, IFSC HDFC0001234.</p>
        </div>

        <div className="space-y-6 print:hidden">
          {inv.tripId && (
            <Card title="Linked Trip"><Link href={`/trips/${inv.tripId}`} className="text-sm font-medium text-brand-600 hover:underline">{inv.tripId}</Link></Card>
          )}
          <Card title="Payments" bodyClassName="p-0">
            <ul className="divide-y divide-slate-100">
              {invPayments.map((p) => (
                <li key={p.id}>
                  <Link href={`/payments/${p.id}`} className="flex items-center justify-between px-5 py-3 hover:bg-slate-50">
                    <span><span className="block text-sm font-medium">{formatCurrency(p.amount)}</span><span className="text-xs text-slate-500">{formatDate(p.date)} · {p.method}</span></span>
                    <Badge status={p.status} />
                  </Link>
                </li>
              ))}
              {invPayments.length === 0 && <li className="px-5 py-3 text-sm text-slate-500">No payments yet</li>}
            </ul>
          </Card>
        </div>
      </div>
    </>
  );
}
