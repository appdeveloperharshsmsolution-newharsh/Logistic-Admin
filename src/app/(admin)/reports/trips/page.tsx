import Link from "next/link";
import { CheckCircle2, Clock, Navigation, XCircle } from "lucide-react";
import { DonutChart, LineChart } from "@/components/charts";
import { Card, LinkTabs, PageHeader, StatCard } from "@/components/ui";
import { monthlyStats, routes, trips } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { ReportToolbar } from "../report-toolbar";
import { reportTabs } from "../tabs";

export const metadata = { title: "Trip Reports" };

export default function TripReportsPage() {
  const by = (s: string) => trips.filter((t) => t.status === s).length;
  const statuses = ["Delivered", "In Transit", "Scheduled", "Delayed", "Cancelled"];
  const routeRows = routes.map((r) => {
    const rt = trips.filter((t) => t.routeId === r.id && t.status !== "Cancelled");
    const freight = rt.reduce((s, t) => s + t.freight, 0);
    return { r, count: rt.length, freight, perKm: rt.length ? freight / (r.distanceKm * rt.length) : 0 };
  });

  return (
    <>
      <PageHeader title="Trip Reports" description="Trip volume, outcomes and route performance" breadcrumbs={[{ label: "Reports", href: "/reports" }, { label: "Trips" }]} actions={<ReportToolbar />} />
      <LinkTabs tabs={reportTabs} active="/reports/trips" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Trips" value={trips.length} icon={Navigation} />
        <StatCard label="Delivered" value={by("Delivered")} icon={CheckCircle2} tone="green" />
        <StatCard label="Delayed" value={by("Delayed")} icon={Clock} tone="amber" />
        <StatCard label="Cancelled" value={by("Cancelled")} icon={XCircle} tone="red" />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card title="Monthly Trip Volume" className="xl:col-span-2">
          <LineChart data={monthlyStats.map((m) => ({ label: m.month, value: m.trips }))} />
        </Card>
        <Card title="Trips by Status">
          <DonutChart data={statuses.map((s) => ({ label: s, value: by(s) }))} />
        </Card>
      </div>
      <Card title="Route Performance" className="mt-6" bodyClassName="p-0">
        <table className="min-w-full divide-y divide-slate-100">
          <thead className="bg-slate-50"><tr><th className="th">Route</th><th className="th text-right">Distance</th><th className="th text-right">Trips</th><th className="th text-right">Freight</th><th className="th text-right">Revenue / km</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {routeRows.map((x) => (
              <tr key={x.r.id}>
                <td className="td"><Link href={`/routes/${x.r.id}`} className="font-medium text-brand-600 hover:underline">{x.r.name}</Link></td>
                <td className="td text-right">{x.r.distanceKm} km</td>
                <td className="td text-right">{x.count}</td>
                <td className="td text-right">{formatCurrency(x.freight)}</td>
                <td className="td text-right">{x.perKm ? `₹${x.perKm.toFixed(1)}` : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}
