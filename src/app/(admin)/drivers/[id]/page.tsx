import Link from "next/link";
import { notFound } from "next/navigation";
import { Award, IndianRupee, Mail, MapPin, Navigation, Pencil, Phone, Star } from "lucide-react";
import { Badge, Card, DetailList, PageHeader, StatCard } from "@/components/ui";
import { expenses, getDriver, getRoute, getVehicle, trips } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";

export const metadata = { title: "Driver Details" };

export default async function DriverDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const d = getDriver(id);
  if (!d) notFound();
  const vehicle = getVehicle(d.vehicleId);
  const dTrips = trips.filter((t) => t.driverId === id);
  const revenue = dTrips.reduce((s, t) => s + t.freight, 0);
  const dExpenses = expenses.filter((e) => e.paidBy === d.name);

  return (
    <>
      <PageHeader
        title={d.name}
        description={`${d.id} · Joined ${formatDate(d.joinedOn)}`}
        breadcrumbs={[{ label: "Drivers", href: "/drivers" }, { label: d.name }]}
        actions={
          <>
            <Badge status={d.status} />
            <Link href={`/drivers/${d.id}/edit`} className="btn-primary"><Pencil className="h-4 w-4" /> Edit</Link>
          </>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Trips Completed" value={d.tripsCompleted} icon={Navigation} />
        <StatCard label="Rating" value={d.rating} icon={Star} tone="amber" />
        <StatCard label="Experience" value={`${d.experienceYears} yrs`} icon={Award} tone="green" />
        <StatCard label="Recent Freight" value={formatCurrency(revenue)} icon={IndianRupee} tone="violet" />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6">
          <Card title="Contact">
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-slate-400" />{d.phone}</li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-slate-400" />{d.email}</li>
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-slate-400" />{d.address}</li>
            </ul>
          </Card>
          <Card title="Licence">
            <DetailList cols={1} items={[{ label: "Licence Number", value: d.licenseNo }, { label: "Expiry", value: formatDate(d.licenseExpiry) }]} />
          </Card>
          <Card title="Assigned Vehicle">
            {vehicle ? (
              <Link href={`/vehicles/${vehicle.id}`} className="block">
                <p className="text-sm font-medium text-brand-600 hover:underline">{vehicle.registration}</p>
                <p className="text-xs text-slate-500">{vehicle.make} {vehicle.model} · {vehicle.type}</p>
              </Link>
            ) : (
              <p className="text-sm text-slate-500">No vehicle assigned.</p>
            )}
          </Card>
        </div>

        <div className="space-y-6 xl:col-span-2">
          <Card title="Trip History" bodyClassName="p-0">
            <table className="min-w-full divide-y divide-slate-100">
              <thead className="bg-slate-50"><tr><th className="th">Trip</th><th className="th">Route</th><th className="th">Date</th><th className="th">Freight</th><th className="th">Status</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {dTrips.map((t) => (
                  <tr key={t.id}>
                    <td className="td"><Link href={`/trips/${t.id}`} className="font-medium text-brand-600 hover:underline">{t.id}</Link></td>
                    <td className="td">{getRoute(t.routeId)?.name}</td>
                    <td className="td">{formatDate(t.startDate)}</td>
                    <td className="td">{formatCurrency(t.freight)}</td>
                    <td className="td"><Badge status={t.status} /></td>
                  </tr>
                ))}
                {dTrips.length === 0 && <tr><td colSpan={5} className="td text-center text-slate-500">No trips</td></tr>}
              </tbody>
            </table>
          </Card>
          <Card title="Expense Claims" bodyClassName="p-0">
            <table className="min-w-full divide-y divide-slate-100">
              <thead className="bg-slate-50"><tr><th className="th">Category</th><th className="th">Date</th><th className="th">Amount</th><th className="th">Status</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {dExpenses.map((e) => (
                  <tr key={e.id}>
                    <td className="td">{e.category}</td>
                    <td className="td">{formatDate(e.date)}</td>
                    <td className="td">{formatCurrency(e.amount)}</td>
                    <td className="td"><Badge status={e.status} /></td>
                  </tr>
                ))}
                {dExpenses.length === 0 && <tr><td colSpan={4} className="td text-center text-slate-500">No claims</td></tr>}
              </tbody>
            </table>
          </Card>
        </div>
      </div>
    </>
  );
}
