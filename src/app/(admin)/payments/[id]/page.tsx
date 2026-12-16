import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Clock, RotateCcw, XCircle } from "lucide-react";
import { Badge, Card, DetailList, PageHeader } from "@/components/ui";
import { getInvoice, invoiceTotals, payments } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";

export const metadata = { title: "Payment Details" };

const icons = { Completed: CheckCircle2, Pending: Clock, Failed: XCircle, Refunded: RotateCcw };
const colors = { Completed: "text-emerald-500 bg-emerald-50", Pending: "text-amber-500 bg-amber-50", Failed: "text-red-500 bg-red-50", Refunded: "text-slate-500 bg-slate-100" };

export default async function PaymentDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = payments.find((x) => x.id === id);
  if (!p) notFound();
  const inv = getInvoice(p.invoiceId);
  const totals = inv ? invoiceTotals(inv) : null;
  const Icon = icons[p.status];

  return (
    <>
      <PageHeader
        title={`Payment ${p.id}`}
        description={`${p.customer} · ${formatDate(p.date)}`}
        breadcrumbs={[{ label: "Payments", href: "/payments" }, { label: p.id }]}
        actions={
          <>
            {p.status === "Completed" && <button className="btn-secondary"><RotateCcw className="h-4 w-4" /> Refund</button>}
            {p.status === "Failed" && <button className="btn-primary">Retry Collection</button>}
            {p.status === "Pending" && <button className="btn-primary"><CheckCircle2 className="h-4 w-4" /> Mark as Received</button>}
          </>
        }
      />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <div className="card flex items-center gap-5 p-6">
            <span className={`flex h-14 w-14 items-center justify-center rounded-full ${colors[p.status]}`}><Icon className="h-7 w-7" /></span>
            <div>
              <p className="text-3xl font-semibold text-slate-900">{formatCurrency(p.amount)}</p>
              <div className="mt-1 flex items-center gap-2 text-sm text-slate-500">via {p.method} <Badge status={p.status} /></div>
            </div>
          </div>
          <Card title="Transaction Details">
            <DetailList
              items={[
                { label: "Payment ID", value: p.id },
                { label: "Reference / UTR", value: p.reference },
                { label: "Method", value: p.method },
                { label: "Date", value: formatDate(p.date) },
                { label: "Customer", value: p.customer },
                { label: "Invoice", value: <Link href={`/invoices/${p.invoiceId}`} className="text-brand-600 hover:underline">{p.invoiceId}</Link> },
              ]}
            />
          </Card>
        </div>
        <Card title="Invoice Summary" className="h-fit">
          {inv && totals ? (
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-slate-500">Invoice</dt><dd><Link href={`/invoices/${inv.id}`} className="text-brand-600 hover:underline">{inv.id}</Link></dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Status</dt><dd><Badge status={inv.status} /></dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Invoice Total</dt><dd>{formatCurrency(totals.total)}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Paid to Date</dt><dd>{formatCurrency(inv.paid)}</dd></div>
              <div className="flex justify-between border-t border-slate-100 pt-2 font-semibold"><dt>Balance</dt><dd>{formatCurrency(totals.balance)}</dd></div>
            </dl>
          ) : (
            <p className="text-sm text-slate-500">Invoice {p.invoiceId} is archived.</p>
          )}
        </Card>
      </div>
    </>
  );
}
