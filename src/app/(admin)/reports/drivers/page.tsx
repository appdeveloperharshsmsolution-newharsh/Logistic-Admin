import Link from "next/link";
import { Star } from "lucide-react";
import { BarList } from "@/components/charts";
import { Badge, Card, LinkTabs, PageHeader } from "@/components/ui";
import { drivers, expenses, trips } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { ReportToolbar } from "../report-toolbar";
import { reportTabs } from "../tabs";

export const metadata = { title: "Driver Reports" };

export default function DriverReportsPage() {
  const rows = drivers.map((d) => {
    const dt = trips.filter((t) => t.driverId === d.id);
    const delivered = dt.filter((t) => t.status === "Delivered").length;
    const delayed = dt.filter((t) => t.status === "Delayed").length;
    const closed = delivered + delayed;
    const claims = expenses.filter((e) => e.paidBy === d.name).reduce((s, e) => s + e.amount, 0);
    return { d, trips: dt.length, delivered, onTime: closed ? Math.round((delivered / closed) * 100) : null, claims, freight: dt.reduce((s, t) => s + t.freight, 0) };
  });

  return (
    <>
      <PageHeader title="Driver Reports" description="Productivity, quality and claims by driver" breadcrumbs={[{ label: "Reports", href: "/reports" }, { label: "Drivers" }]} actions={<ReportToolbar />} />
      <LinkTabs tabs={reportTabs} active="/reports/drivers" />
      <div className="grid gap-6 xl:grid-cols-2">
        <Card title="Lifetime Trips Completed">
          <BarList data={[...drivers].sort((a, b) => b.tripsCompleted - a.tripsCompleted).map((d) => ({ label: d.name, value: d.tripsCompleted }))} />
        </Card>
        <Card title="Driver Rating">
          <BarList data={[...drivers].sort((a, b) => b.rating - a.rating).map((d) => ({ label: d.name, value: d.rating }))} format={(n) => `${n} ★`} />
        </Card>
      </div>
      <Card title="Driver Performance (period)" className="mt-6" bodyClassName="p-0">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50">
              <tr><th className="th">Driver</th><th className="th">Status</th><th className="th text-right">Trips</th><th className="th text-right">Delivered</th><th className="th text-right">On-time %</th><th className="th text-right">Freight</th><th className="th text-right">Claims</th><th className="th text-right">Rating</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r) => (
                <tr key={r.d.id}>
                  <td className="td"><Link href={`/drivers/${r.d.id}`} className="font-medium text-brand-600 hover:underline">{r.d.name}</Link></td>
                  <td className="td"><Badge status={r.d.status} /></td>
                  <td className="td text-right">{r.trips}</td>
                  <td className="td text-right">{r.delivered}</td>
                  <td className="td text-right">{r.onTime === null ? "—" : `${r.onTime}%`}</td>
                  <td className="td text-right">{formatCurrency(r.freight)}</td>
                  <td className="td text-right">{formatCurrency(r.claims)}</td>
                  <td className="td text-right"><span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />{r.d.rating}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
