import Link from "next/link";
import { BarList, DonutChart } from "@/components/charts";
import { Badge, Card, LinkTabs, PageHeader } from "@/components/ui";
import { expenses, fuelRecords, maintenance, trips, vehicles } from "@/lib/data";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { ReportToolbar } from "../report-toolbar";
import { reportTabs } from "../tabs";

export const metadata = { title: "Vehicle Reports" };

export default function VehicleReportsPage() {
  const rows = vehicles.map((v) => {
    const fuel = fuelRecords.filter((f) => f.vehicleId === v.id).reduce((s, f) => s + f.liters * f.pricePerLiter, 0);
    const maint = maintenance.filter((m) => m.vehicleId === v.id).reduce((s, m) => s + m.cost, 0);
    const other = expenses.filter((e) => e.vehicleId === v.id).reduce((s, e) => s + e.amount, 0);
    const vt = trips.filter((t) => t.vehicleId === v.id && t.status !== "Cancelled");
    const revenue = vt.reduce((s, t) => s + t.freight, 0);
    return { v, fuel, maint, other, cost: fuel + maint + other, revenue, trips: vt.length };
  });

  return (
    <>
      <PageHeader title="Vehicle Reports" description="Cost, revenue and utilization per vehicle" breadcrumbs={[{ label: "Reports", href: "/reports" }, { label: "Vehicles" }]} actions={<ReportToolbar />} />
      <LinkTabs tabs={reportTabs} active="/reports/vehicles" />
      <div className="grid gap-6 xl:grid-cols-2">
        <Card title="Operating Cost by Vehicle">
          <BarList data={[...rows].sort((a, b) => b.cost - a.cost).map((r) => ({ label: r.v.registration, value: r.cost }))} format={formatCurrency} />
        </Card>
        <Card title="Fleet by Type">
          <DonutChart data={[...new Set(vehicles.map((v) => v.type))].map((t) => ({ label: t, value: vehicles.filter((v) => v.type === t).length }))} />
        </Card>
      </div>
      <Card title="Vehicle Performance" className="mt-6" bodyClassName="p-0">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50">
              <tr>
                <th className="th">Vehicle</th><th className="th">Status</th><th className="th text-right">Odometer</th><th className="th text-right">Trips</th>
                <th className="th text-right">Revenue</th><th className="th text-right">Fuel</th><th className="th text-right">Maintenance</th><th className="th text-right">Other</th><th className="th text-right">Net</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r) => (
                <tr key={r.v.id}>
                  <td className="td"><Link href={`/vehicles/${r.v.id}`} className="font-medium text-brand-600 hover:underline">{r.v.registration}</Link></td>
                  <td className="td"><Badge status={r.v.status} /></td>
                  <td className="td text-right">{formatNumber(r.v.odometerKm)} km</td>
                  <td className="td text-right">{r.trips}</td>
                  <td className="td text-right">{formatCurrency(r.revenue)}</td>
                  <td className="td text-right">{formatCurrency(r.fuel)}</td>
                  <td className="td text-right">{formatCurrency(r.maint)}</td>
                  <td className="td text-right">{formatCurrency(r.other)}</td>
                  <td className={`td text-right font-medium ${r.revenue - r.cost < 0 ? "text-red-600" : "text-emerald-700"}`}>{formatCurrency(r.revenue - r.cost)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
