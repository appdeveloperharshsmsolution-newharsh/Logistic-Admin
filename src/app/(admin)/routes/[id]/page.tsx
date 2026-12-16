import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, IndianRupee, Navigation, Route as RouteIcon } from "lucide-react";
import { Badge, Card, PageHeader, StatCard } from "@/components/ui";
import { getRoute, trips } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { RouteForm } from "../route-form";

export const metadata = { title: "Route Details" };

export default async function RouteDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const route = getRoute(id);
  if (!route) notFound();
  const rTrips = trips.filter((t) => t.routeId === id);

  return (
    <>
      <PageHeader
        title={route.name}
        description={`${route.origin} → ${route.destination}`}
        breadcrumbs={[{ label: "Routes", href: "/routes" }, { label: route.name }]}
        actions={<Badge status={route.active ? "Active" : "Inactive"} />}
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Distance" value={`${route.distanceKm} km`} icon={RouteIcon} />
        <StatCard label="Est. Time" value={`${route.estHours} h`} icon={Clock} tone="violet" />
        <StatCard label="Toll" value={formatCurrency(route.tollCost)} icon={IndianRupee} tone="amber" />
        <StatCard label="Trips on Route" value={rTrips.length} icon={Navigation} tone="green" />
      </div>
      <RouteForm route={route} />
      <Card title="Trips on this Route" className="mt-6" bodyClassName="p-0">
        <table className="min-w-full divide-y divide-slate-100">
          <thead className="bg-slate-50"><tr><th className="th">Trip</th><th className="th">Customer</th><th className="th">Date</th><th className="th">Status</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {rTrips.map((t) => (
              <tr key={t.id}>
                <td className="td"><Link href={`/trips/${t.id}`} className="font-medium text-brand-600 hover:underline">{t.id}</Link></td>
                <td className="td">{t.customer}</td>
                <td className="td">{formatDate(t.startDate)}</td>
                <td className="td"><Badge status={t.status} /></td>
              </tr>
            ))}
            {rTrips.length === 0 && <tr><td colSpan={4} className="td text-center text-slate-500">No trips yet</td></tr>}
          </tbody>
        </table>
      </Card>
    </>
  );
}
