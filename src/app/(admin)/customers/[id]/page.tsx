import Link from "next/link";
import { IndianRupee, Package, Star, Wallet } from "lucide-react";
import { Badge, Card, DetailList, PageHeader, StatCard } from "@/components/ui";
import { serverApi, serverList } from "@/lib/api-server";
import type { Customer, Shipment, WalletTransaction } from "@/lib/types";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { CustomerActions } from "./actions";

export const metadata = { title: "Customer Details" };

export default async function CustomerDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const q = encodeURIComponent(id);
  const c = await serverApi<Customer & { walletTransactions: WalletTransaction[] }>(`/customers/${q}`);
  const shipments = await serverList<Shipment>(`/shipments?customerId=${q}&limit=20`);

  return (
    <>
      <PageHeader
        title={c.name}
        description={`${c.phone}${c.company ? ` · ${c.company}` : ""} · customer since ${formatDateTime(c.createdAt)}`}
        breadcrumbs={[{ label: "Customers", href: "/customers" }, { label: c.name }]}
        actions={<Badge status={c.status} />}
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Shipments" value={c.shipments} icon={Package} />
        <StatCard label="Spent" value={formatCurrency(c.spent)} icon={IndianRupee} tone="green" />
        <StatCard label="Wallet" value={formatCurrency(c.wallet)} icon={Wallet} tone="violet" />
        <StatCard label="Rating" value={`${c.rating} ★`} icon={Star} tone="amber" />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <Card title="Recent Shipments" bodyClassName="p-0">
            <table className="min-w-full divide-y divide-slate-100">
              <thead className="bg-slate-50"><tr><th className="th">Shipment</th><th className="th">Route</th><th className="th">Booked</th><th className="th">Price</th><th className="th">Status</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {shipments.data.map((s) => (
                  <tr key={s.id}>
                    <td className="td"><Link className="font-medium text-brand-600 hover:underline" href={`/shipments/${s.id}`}>{s.id}</Link></td>
                    <td className="td">{s.fromCity} → {s.toCity}</td>
                    <td className="td">{formatDateTime(s.createdAt)}</td>
                    <td className="td">{formatCurrency(s.price)}</td>
                    <td className="td"><Badge status={s.status} /></td>
                  </tr>
                ))}
                {shipments.data.length === 0 && <tr><td colSpan={5} className="td text-center text-slate-500">No shipments yet</td></tr>}
              </tbody>
            </table>
          </Card>

          <Card title="Wallet History" bodyClassName="p-0">
            <table className="min-w-full divide-y divide-slate-100">
              <thead className="bg-slate-50"><tr><th className="th">Date</th><th className="th">Type</th><th className="th">Details</th><th className="th text-right">Amount</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {c.walletTransactions.map((t) => (
                  <tr key={t.id}>
                    <td className="td">{formatDateTime(t.createdAt)}</td>
                    <td className="td">{t.kind}</td>
                    <td className="td">{t.note ?? "—"}</td>
                    <td className={`td text-right font-medium ${t.amount < 0 ? "text-slate-900" : "text-emerald-700"}`}>
                      {t.amount > 0 ? "+" : "−"}{formatCurrency(Math.abs(t.amount))}
                    </td>
                  </tr>
                ))}
                {c.walletTransactions.length === 0 && <tr><td colSpan={4} className="td text-center text-slate-500">No wallet activity</td></tr>}
              </tbody>
            </table>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="Contact">
            <DetailList
              cols={1}
              items={[
                { label: "Customer ID", value: c.id },
                { label: "Phone", value: c.phone },
                { label: "Email", value: c.email || "—" },
                { label: "Company", value: c.company || "—" },
                { label: "Last Login", value: c.lastLogin ? formatDateTime(c.lastLogin) : "—" },
              ]}
            />
          </Card>
          <Card title="Actions">
            <CustomerActions id={c.id} status={c.status} />
          </Card>
        </div>
      </div>
    </>
  );
}
