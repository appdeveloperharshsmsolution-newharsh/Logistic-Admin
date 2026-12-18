import Link from "next/link";
import { FileText, Fuel, Gauge, Navigation, Pencil, Wrench } from "lucide-react";
import { Badge, Card, DetailList, PageHeader, StatCard } from "@/components/ui";
import { serverApi, serverList } from "@/lib/api-server";
import type { Driver, FuelRecord, Maintenance, Trip, Vehicle } from "@/lib/types";
import { formatCurrency, formatDate, formatNumber } from "@/lib/utils";

export const metadata = { title: "Vehicle Details" };

// Rows from the backend's list views, which add a few joined columns.
type TripRow = Trip & { routeName: string };
type DocumentRow = { id: string; kind: string; fileName: string; createdAt: string };

export default async function VehicleDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const q = encodeURIComponent(id);
  const v = await serverApi<Vehicle>(`/vehicles/${q}`);
  // Lists the user may not have permission to see come back empty instead of failing the page.
  const [driver, trips, fuel, maint, docs] = await Promise.all([
    v.driverId ? serverApi<Driver>(`/drivers/${encodeURIComponent(v.driverId)}`).catch(() => null) : null,
    serverList<TripRow>(`/trips?vehicleId=${q}&limit=10`),
    serverList<FuelRecord>(`/fuel?vehicleId=${q}&limit=500`),
    serverList<Maintenance>(`/maintenance?vehicleId=${q}&limit=10`),
    serverList<DocumentRow>(`/documents?entityType=vehicles&entityId=${q}`),
  ]);
  const fuelCost = fuel.data.reduce((s, f) => s + f.liters * f.pricePerLiter, 0);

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
        <StatCard label="Trips" value={trips.total} icon={Navigation} tone="violet" />
        <StatCard label="Fuel Spend" value={formatCurrency(fuelCost)} icon={Fuel} tone="amber" />
        <StatCard label="Service Records" value={maint.total} icon={Wrench} tone="green" />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <Card title="Vehicle Information">
            <DetailList
              cols={3}
              items={[
                { label: "Vehicle ID", value: v.id },
                { label: "Registration", value: v.registration },
                { label: "VIN", value: v.vin ?? "—" },
                { label: "Make", value: v.make },
                { label: "Model", value: v.model },
                { label: "Year", value: v.year },
                { label: "Type", value: v.type },
                { label: "Capacity", value: `${v.capacityTons} tons` },
                { label: "Fuel Type", value: v.fuelType },
              ]}
            />
            {v.notes && <p className="mt-4 whitespace-pre-line border-t border-slate-100 pt-4 text-sm text-slate-600">{v.notes}</p>}
          </Card>

          <Card title="Recent Trips" bodyClassName="p-0">
            <table className="min-w-full divide-y divide-slate-100">
              <thead className="bg-slate-50"><tr><th className="th">Trip</th><th className="th">Route</th><th className="th">Date</th><th className="th">Status</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {trips.data.map((t) => (
                  <tr key={t.id}>
                    <td className="td"><Link className="font-medium text-brand-600 hover:underline" href={`/trips/${t.id}`}>{t.id}</Link></td>
                    <td className="td">{t.routeName}</td>
                    <td className="td">{formatDate(t.startDate)}</td>
                    <td className="td"><Badge status={t.status} /></td>
                  </tr>
                ))}
                {trips.data.length === 0 && <tr><td colSpan={4} className="td text-center text-slate-500">No trips yet</td></tr>}
              </tbody>
            </table>
          </Card>

          <Card title="Maintenance History" bodyClassName="p-0">
            <table className="min-w-full divide-y divide-slate-100">
              <thead className="bg-slate-50"><tr><th className="th">Service</th><th className="th">Date</th><th className="th">Cost</th><th className="th">Status</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {maint.data.map((m) => (
                  <tr key={m.id}>
                    <td className="td"><Link className="font-medium text-brand-600 hover:underline" href={`/maintenance/${m.id}`}>{m.type}</Link></td>
                    <td className="td">{formatDate(m.scheduledDate)}</td>
                    <td className="td">{formatCurrency(m.cost)}</td>
                    <td className="td"><Badge status={m.status} /></td>
                  </tr>
                ))}
                {maint.data.length === 0 && <tr><td colSpan={4} className="td text-center text-slate-500">No service records</td></tr>}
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
                { label: "Fitness Certificate Expiry", value: v.fitnessExpiry ? formatDate(v.fitnessExpiry) : "—" },
              ]}
            />
          </Card>
          <Card title="Documents" bodyClassName="p-0">
            <ul className="divide-y divide-slate-100">
              {docs.data.map((d) => (
                <li key={d.id}>
                  <a href={`/api/documents/${d.id}/file`} target="_blank" rel="noreferrer" className="flex items-center gap-3 px-5 py-3 text-sm hover:bg-slate-50">
                    <FileText className="h-4 w-4 shrink-0 text-slate-400" />
                    <span className="min-w-0">
                      <span className="block font-medium text-slate-900">{d.kind}</span>
                      <span className="block truncate text-xs text-slate-500">{d.fileName}</span>
                    </span>
                  </a>
                </li>
              ))}
              {docs.data.length === 0 && <li className="px-5 py-3 text-sm text-slate-500">No documents uploaded</li>}
            </ul>
          </Card>
          <Card title="Recent Fuel Entries" bodyClassName="p-0">
            <ul className="divide-y divide-slate-100">
              {fuel.data.slice(0, 10).map((f) => (
                <li key={f.id}>
                  <Link href={`/fuel/${f.id}`} className="flex justify-between px-5 py-3 text-sm hover:bg-slate-50">
                    <span>{formatDate(f.date)} · {f.liters} L</span>
                    <span className="font-medium">{formatCurrency(f.liters * f.pricePerLiter)}</span>
                  </Link>
                </li>
              ))}
              {fuel.data.length === 0 && <li className="px-5 py-3 text-sm text-slate-500">No fuel records</li>}
            </ul>
          </Card>
        </div>
      </div>
    </>
  );
}
