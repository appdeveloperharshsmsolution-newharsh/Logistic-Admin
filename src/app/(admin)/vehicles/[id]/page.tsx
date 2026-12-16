import Link from "next/link";
import { notFound } from "next/navigation";
import { Fuel, Gauge, Navigation, Pencil, Wrench } from "lucide-react";
import { Badge, Card, DetailList, PageHeader, StatCard } from "@/components/ui";
import { fuelRecords, getDriver, getRoute, getVehicle, maintenance, trips } from "@/lib/data";
import { formatCurrency, formatDate, formatNumber } from "@/lib/utils";

export const metadata = { title: "Vehicle Details" };

export default async function VehicleDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const v = getVehicle(id);
  if (!v) notFound();
  const driver = getDriver(v.driverId);
  const vTrips = trips.filter((t) => t.vehicleId === id);
  const vFuel = fuelRecords.filter((f) => f.vehicleId === id);
  const vMaint = maintenance.filter((m) => m.vehicleId === id);
  const fuelCost = vFuel.reduce((s, f) => s + f.liters * f.pricePerLiter, 0);

  return (
    <>
      <PageHeader
        title={v.registration}
        description={`${v.make} ${v.model} · ${v.year} · ${v.type}`}
        breadcrumbs={[{ label: "Vehicles", href: "/vehicles" }, { label: v.registration }]}
        actions={
          <>
            <Badge status={v.status} />
            <Link href={`/maintenance/new?vehicle=${v.id}`} className="btn-secondary"><Wrench className="h-4 w-4" /> Schedule Service</Link>
            <Link href={`/vehicles/${v.id}/edit`} className="btn-primary"><Pencil className="h-4 w-4" /> Edit</Link>
          </>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Odometer" value={`${formatNumber(v.odometerKm)} km`} icon={Gauge} />
        <StatCard label="Trips" value={vTrips.length} icon={Navigation} tone="violet" />
        <StatCard label="Fuel Spend" value={formatCurrency(fuelCost)} icon={Fuel} tone="amber" />
        <StatCard label="Service Records" value={vMaint.length} icon={Wrench} tone="green" />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <Card title="Vehicle Information">
            <DetailList
              cols={3}
              items={[
                { label: "Vehicle ID", value: v.id },
                { label: "Registration", value: v.registration },
                { label: "VIN", value: v.vin },
                { label: "Make", value: v.make },
                { label: "Model", value: v.model },
                { label: "Year", value: v.year },
                { label: "Type", value: v.type },
                { label: "Capacity", value: `${v.capacityTons} tons` },
                { label: "Fuel Type", value: v.fuelType },
              ]}
            />
          </Card>

          <Card title="Recent Trips" bodyClassName="p-0">
            <table className="min-w-full divide-y divide-slate-100">
              <thead className="bg-slate-50"><tr><th className="th">Trip</th><th className="th">Route</th><th className="th">Date</th><th className="th">Status</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {vTrips.map((t) => (
                  <tr key={t.id}>
                    <td className="td"><Link className="font-medium text-brand-600 hover:underline" href={`/trips/${t.id}`}>{t.id}</Link></td>
                    <td className="td">{getRoute(t.routeId)?.name}</td>
                    <td className="td">{formatDate(t.startDate)}</td>
                    <td className="td"><Badge status={t.status} /></td>
                  </tr>
                ))}
                {vTrips.length === 0 && <tr><td colSpan={4} className="td text-center text-slate-500">No trips yet</td></tr>}
              </tbody>
            </table>
          </Card>

          <Card title="Maintenance History" bodyClassName="p-0">
            <table className="min-w-full divide-y divide-slate-100">
              <thead className="bg-slate-50"><tr><th className="th">Service</th><th className="th">Date</th><th className="th">Cost</th><th className="th">Status</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {vMaint.map((m) => (
                  <tr key={m.id}>
                    <td className="td"><Link className="font-medium text-brand-600 hover:underline" href={`/maintenance/${m.id}`}>{m.type}</Link></td>
                    <td className="td">{formatDate(m.scheduledDate)}</td>
                    <td className="td">{formatCurrency(m.cost)}</td>
                    <td className="td"><Badge status={m.status} /></td>
                  </tr>
                ))}
                {vMaint.length === 0 && <tr><td colSpan={4} className="td text-center text-slate-500">No service records</td></tr>}
              </tbody>
            </table>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="Assigned Driver">
            {driver ? (
              <Link href={`/drivers/${driver.id}`} className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 font-semibold text-brand-700">
                  {driver.name.split(" ").map((p) => p[0]).join("")}
                </span>
                <span>
                  <span className="block text-sm font-medium text-slate-900">{driver.name}</span>
                  <span className="block text-xs text-slate-500">{driver.phone}</span>
                </span>
              </Link>
            ) : (
              <p className="text-sm text-slate-500">No driver assigned.</p>
            )}
          </Card>
          <Card title="Compliance">
            <DetailList
              cols={1}
              items={[
                { label: "Insurance Expiry", value: formatDate(v.insuranceExpiry) },
                { label: "Fitness Certificate Expiry", value: formatDate(v.fitnessExpiry) },
              ]}
            />
          </Card>
          <Card title="Recent Fuel Entries" bodyClassName="p-0">
            <ul className="divide-y divide-slate-100">
              {vFuel.map((f) => (
                <li key={f.id}>
                  <Link href={`/fuel/${f.id}`} className="flex justify-between px-5 py-3 text-sm hover:bg-slate-50">
                    <span>{formatDate(f.date)} · {f.liters} L</span>
                    <span className="font-medium">{formatCurrency(f.liters * f.pricePerLiter)}</span>
                  </Link>
                </li>
              ))}
              {vFuel.length === 0 && <li className="px-5 py-3 text-sm text-slate-500">No fuel records</li>}
            </ul>
          </Card>
        </div>
      </div>
    </>
  );
}
