import Link from "next/link";
import { IndianRupee, Receipt, TrendingUp, Wallet } from "lucide-react";
import { BarChart, BarList } from "@/components/charts";
import { Badge, Card, LinkTabs, PageHeader, StatCard } from "@/components/ui";
import { expenses, fuelRecords, invoices, invoiceTotals, maintenance, monthlyStats } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ReportToolbar } from "../report-toolbar";
import { reportTabs } from "../tabs";

export const metadata = { title: "Financial Reports" };

export default function FinancialReportsPage() {
  const revenue = monthlyStats.reduce((s, m) => s + m.revenue, 0);
  const cost = monthlyStats.reduce((s, m) => s + m.expenses, 0);
  const receivables = invoices.filter((i) => i.status !== "Draft" && i.status !== "Paid").map((i) => ({ ...i, ...invoiceTotals(i) }));

  const breakdown = [
    { label: "Fuel", value: Math.round(fuelRecords.reduce((s, f) => s + f.liters * f.pricePerLiter, 0)) },
    { label: "Maintenance", value: maintenance.reduce((s, m) => s + m.cost, 0) },
    ...[...new Set(expenses.map((e) => e.category))].map((c) => ({ label: c, value: expenses.filter((e) => e.category === c).reduce((s, e) => s + e.amount, 0) })),
  ].sort((a, b) => b.value - a.value);

  return (
    <>
      <PageHeader title="Financial Reports" description="Profit & loss, cost breakdown and receivables" breadcrumbs={[{ label: "Reports", href: "/reports" }, { label: "Financial" }]} actions={<ReportToolbar />} />
      <LinkTabs tabs={reportTabs} active="/reports/financial" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Revenue" value={formatCurrency(revenue)} icon={IndianRupee} tone="green" />
        <StatCard label="Expenses" value={formatCurrency(cost)} icon={Receipt} tone="red" />
        <StatCard label="Net Profit" value={formatCurrency(revenue - cost)} icon={TrendingUp} tone="violet" />
        <StatCard label="Receivables" value={formatCurrency(receivables.reduce((s, i) => s + i.balance, 0))} icon={Wallet} tone="amber" />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card title="Monthly Profit & Loss" className="xl:col-span-2">
          <BarChart data={monthlyStats.map((m) => ({ label: m.month, values: [m.revenue, m.expenses, m.revenue - m.expenses] }))} series={["Revenue", "Expenses", "Profit"]} format={formatCurrency} />
        </Card>
        <Card title="Cost Breakdown (Dec)">
          <BarList data={breakdown} format={formatCurrency} />
        </Card>
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card title="P&L Statement" bodyClassName="p-0">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50"><tr><th className="th">Month</th><th className="th text-right">Revenue</th><th className="th text-right">Expenses</th><th className="th text-right">Profit</th><th className="th text-right">Margin</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {monthlyStats.map((m) => (
                <tr key={m.month}>
                  <td className="td">{m.month} 2026</td>
                  <td className="td text-right">{formatCurrency(m.revenue)}</td>
                  <td className="td text-right">{formatCurrency(m.expenses)}</td>
                  <td className="td text-right font-medium">{formatCurrency(m.revenue - m.expenses)}</td>
                  <td className="td text-right">{(((m.revenue - m.expenses) / m.revenue) * 100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        <Card title="Accounts Receivable" bodyClassName="p-0">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50"><tr><th className="th">Invoice</th><th className="th">Customer</th><th className="th">Due</th><th className="th text-right">Balance</th><th className="th">Status</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {receivables.map((i) => (
                <tr key={i.id}>
                  <td className="td"><Link href={`/invoices/${i.id}`} className="font-medium text-brand-600 hover:underline">{i.id}</Link></td>
                  <td className="td">{i.customer}</td>
                  <td className="td">{formatDate(i.dueDate)}</td>
                  <td className="td text-right">{formatCurrency(i.balance)}</td>
                  <td className="td"><Badge status={i.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </>
  );
}
