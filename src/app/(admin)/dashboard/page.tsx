import Link from "next/link";
import { AlertTriangle, IndianRupee, Navigation, Plus, Truck, UserRound, Wrench } from "lucide-react";
import { Badge, Card, PageHeader, Progress, StatCard } from "@/components/ui";
import { BarChart, DonutChart, LineChart } from "@/components/charts";
import { drivers, getDriver, getRoute, getVehicle, maintenance, monthlyStats, notifications, trips, vehicles } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";

export const metadata = { title: "Dashboard" };

export default function DashboardPage() {
  const active = vehicles.filter((v) => v.status === "Active").length;
  const onTrip = drivers.filter((d) => d.status === "On Trip").length;
  const running = trips.filter((t) => t.status === "In Transit" || t.status === "Delayed");
  const month = monthlyStats[monthlyStats.length - 1];
  const dueMaintenance = maintenance.filter((m) => m.status !== "Completed");
  const alerts = notifications.filter((n) => n.type === "alert" || n.type === "warning").slice(0, 4);

  const statusCounts = (["Active", "In Maintenance", "Idle", "Inactive"] as const).map((s) => ({
    label: s,
    value: vehicles.filter((v) => v.status === s).length,
  }));

  return (
    <>
      <PageHeader
        title="Dashboard"
        description={`Fleet overview for ${formatDate("2026-12-16")}`}
        actions={
          <>
            <Link href="/dispatch/new" className="btn-secondary">Assign Dispatch</Link>
            <Link href="/trips/new" className="btn-primary"><Plus className="h-4 w-4" /> Create Trip</Link>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active Vehicles" value={`${active}/${vehicles.length}`} icon={Truck} tone="blue" hint={`${vehicles.length - active} not in service`} />
        <StatCard label="Drivers on Trip" value={onTrip} icon={UserRound} tone="green" hint={`${drivers.filter((d) => d.status === "Available").length} available`} />
        <StatCard label="Running Trips" value={running.length} icon={Navigation} tone="violet" hint={`${trips.filter((t) => t.status === "Delayed").length} delayed`} />
        <StatCard label="Revenue (Dec)" value={formatCurrency(month.revenue)} icon={IndianRupee} tone="amber" hint={`Expenses ${formatCurrency(month.expenses)}`} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card title="Revenue vs Expenses" className="xl:col-span-2">
          <BarChart
            data={monthlyStats.map((m) => ({ label: m.month, values: [m.revenue, m.expenses] }))}
            series={["Revenue", "Expenses"]}
            format={formatCurrency}
          />
        </Card>
        <Card title="Fleet Status">
          <DonutChart data={statusCounts} />
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card title="Live Trips" className="xl:col-span-2" actions={<Link href="/tracking" className="text-sm font-medium text-brand-600 hover:underline">Open tracking</Link>} bodyClassName="p-0">
          <ul className="divide-y divide-slate-100">
            {running.map((t) => (
              <li key={t.id}>
                <Link href={`/trips/${t.id}`} className="flex flex-wrap items-center gap-4 px-5 py-4 hover:bg-slate-50">
                  <div className="min-w-[160px]">
                    <p className="text-sm font-medium text-slate-900">{t.id} · {t.customer}</p>
                    <p className="text-xs text-slate-500">{getRoute(t.routeId)?.name}</p>
                  </div>
                  <div className="text-xs text-slate-500">
                    {getVehicle(t.vehicleId)?.registration}<br />{getDriver(t.driverId)?.name}
                  </div>
                  <div className="ml-auto flex w-48 items-center gap-3">
                    <Progress value={t.progress} />
                    <span className="text-xs font-medium text-slate-700">{t.progress}%</span>
                  </div>
                  <Badge status={t.status} />
                </Link>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Alerts" actions={<Link href="/notifications" className="text-sm font-medium text-brand-600 hover:underline">View all</Link>} bodyClassName="p-0">
          <ul className="divide-y divide-slate-100">
            {alerts.map((n) => (
              <li key={n.id}>
                <Link href={n.link ?? "/notifications"} className="flex gap-3 px-5 py-3.5 hover:bg-slate-50">
                  <AlertTriangle className={n.type === "alert" ? "mt-0.5 h-4 w-4 shrink-0 text-red-500" : "mt-0.5 h-4 w-4 shrink-0 text-amber-500"} />
                  <div>
                    <p className="text-sm font-medium text-slate-900">{n.title}</p>
                    <p className="text-xs text-slate-500">{n.message}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card title="Trips per Month" className="xl:col-span-2">
          <LineChart data={monthlyStats.map((m) => ({ label: m.month, value: m.trips }))} />
        </Card>
        <Card title="Upcoming Maintenance" actions={<Link href="/maintenance" className="text-sm font-medium text-brand-600 hover:underline">All</Link>} bodyClassName="p-0">
          <ul className="divide-y divide-slate-100">
            {dueMaintenance.map((m) => (
              <li key={m.id}>
                <Link href={`/maintenance/${m.id}`} className="flex items-center gap-3 px-5 py-3.5 hover:bg-slate-50">
                  <Wrench className="h-4 w-4 shrink-0 text-slate-400" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-900">{m.type}</p>
                    <p className="text-xs text-slate-500">{getVehicle(m.vehicleId)?.registration} · {formatDate(m.scheduledDate)}</p>
                  </div>
                  <Badge status={m.status} className="ml-auto" />
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
