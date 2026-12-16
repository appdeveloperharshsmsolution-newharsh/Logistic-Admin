import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Circle, FileText, MapPin } from "lucide-react";
import { Badge, Card, DetailList, PageHeader, Progress } from "@/components/ui";
import { expenses, getDriver, getRoute, getTrip, getVehicle, invoices } from "@/lib/data";
import { cn, formatCurrency, formatDate } from "@/lib/utils";

export const metadata = { title: "Trip Details" };

export default async function TripDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = getTrip(id);
  if (!t) notFound();
  const route = getRoute(t.routeId);
  const vehicle = getVehicle(t.vehicleId);
  const driver = getDriver(t.driverId);
  const tExpenses = expenses.filter((e) => e.tripId === id);
  const invoice = invoices.find((i) => i.tripId === id);

  const stops = route ? [route.origin, ...route.stops, route.destination] : [];
  const reached = Math.round((t.progress / 100) * (stops.length - 1));

  return (
    <>
      <PageHeader
        title={`Trip ${t.id}`}
        description={`${t.customer} · ${route?.name}`}
        breadcrumbs={[{ label: "Trips", href: "/trips" }, { label: t.id }]}
        actions={
          <>
            <Badge status={t.status} />
            {t.status === "In Transit" || t.status === "Delayed" ? <Link href="/tracking" className="btn-secondary"><MapPin className="h-4 w-4" /> Track Live</Link> : null}
            {invoice ? (
              <Link href={`/invoices/${invoice.id}`} className="btn-primary"><FileText className="h-4 w-4" /> View Invoice</Link>
            ) : (
              <Link href={`/invoices/new?trip=${t.id}`} className="btn-primary"><FileText className="h-4 w-4" /> Generate Invoice</Link>
            )}
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <Card title="Progress">
            <div className="mb-6 flex items-center gap-3"><Progress value={t.progress} /><span className="text-sm font-medium">{t.progress}%</span></div>
            <ol className="relative space-y-5 border-l-2 border-slate-100 pl-6">
              {stops.map((s, i) => (
                <li key={s} className="relative">
                  <span className="absolute -left-[33px] top-0 bg-white">
                    {i <= reached && t.progress > 0 ? <CheckCircle2 className="h-5 w-5 text-emerald-500" /> : <Circle className="h-5 w-5 text-slate-300" />}
                  </span>
                  <p className={cn("text-sm font-medium", i <= reached && t.progress > 0 ? "text-slate-900" : "text-slate-500")}>{s}</p>
                  <p className="text-xs text-slate-500">{i === 0 ? "Origin" : i === stops.length - 1 ? "Destination" : "Stop"}</p>
                </li>
              ))}
            </ol>
          </Card>
          <Card title="Shipment Details">
            <DetailList
              cols={3}
              items={[
                { label: "Customer", value: t.customer },
                { label: "Cargo", value: t.cargo },
                { label: "Weight", value: `${t.weightTons} tons` },
                { label: "Start Date", value: formatDate(t.startDate) },
                { label: "Expected Delivery", value: formatDate(t.endDate) },
                { label: "Freight", value: formatCurrency(t.freight) },
                { label: "Distance", value: `${route?.distanceKm} km` },
                { label: "Est. Duration", value: `${route?.estHours} h` },
                { label: "Toll Estimate", value: formatCurrency(route?.tollCost ?? 0) },
              ]}
            />
          </Card>
          <Card title="Trip Expenses" bodyClassName="p-0" actions={<Link href={`/expenses/new?trip=${t.id}`} className="text-sm font-medium text-brand-600 hover:underline">Add expense</Link>}>
            <table className="min-w-full divide-y divide-slate-100">
              <thead className="bg-slate-50"><tr><th className="th">Category</th><th className="th">Description</th><th className="th">Amount</th><th className="th">Status</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {tExpenses.map((e) => (
                  <tr key={e.id}><td className="td">{e.category}</td><td className="td">{e.description}</td><td className="td">{formatCurrency(e.amount)}</td><td className="td"><Badge status={e.status} /></td></tr>
                ))}
                {tExpenses.length === 0 && <tr><td colSpan={4} className="td text-center text-slate-500">No expenses recorded</td></tr>}
              </tbody>
            </table>
          </Card>
        </div>
        <div className="space-y-6">
          <Card title="Vehicle">
            {vehicle && (
              <Link href={`/vehicles/${vehicle.id}`}>
                <p className="text-sm font-medium text-brand-600 hover:underline">{vehicle.registration}</p>
                <p className="text-xs text-slate-500">{vehicle.make} {vehicle.model} · {vehicle.capacityTons}t</p>
              </Link>
            )}
          </Card>
          <Card title="Driver">
            {driver && (
              <Link href={`/drivers/${driver.id}`}>
                <p className="text-sm font-medium text-brand-600 hover:underline">{driver.name}</p>
                <p className="text-xs text-slate-500">{driver.phone}</p>
              </Link>
            )}
          </Card>
          <Card title="Financial Summary">
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-slate-500">Freight</dt><dd>{formatCurrency(t.freight)}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Expenses</dt><dd>− {formatCurrency(tExpenses.reduce((s, e) => s + e.amount, 0))}</dd></div>
              <div className="flex justify-between border-t border-slate-100 pt-2 font-semibold"><dt>Net</dt><dd>{formatCurrency(t.freight - tExpenses.reduce((s, e) => s + e.amount, 0))}</dd></div>
            </dl>
          </Card>
        </div>
      </div>
    </>
  );
}
