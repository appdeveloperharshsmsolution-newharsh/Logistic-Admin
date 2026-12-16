import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, DetailList, PageHeader } from "@/components/ui";
import { LineChart } from "@/components/charts";
import { fuelRecords, getDriver, getVehicle } from "@/lib/data";
import { formatCurrency, formatDate, formatNumber } from "@/lib/utils";

export const metadata = { title: "Fuel Details" };

export default async function FuelDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const f = fuelRecords.find((r) => r.id === id);
  if (!f) notFound();
  const vehicle = getVehicle(f.vehicleId);
  const driver = getDriver(f.driverId);

  // History for the same vehicle, oldest → newest, with km/L between fill-ups
  const history = fuelRecords
    .filter((r) => r.vehicleId === f.vehicleId)
    .sort((a, b) => a.odometerKm - b.odometerKm)
    .map((r, i, arr) => ({ ...r, kmpl: i > 0 ? (r.odometerKm - arr[i - 1].odometerKm) / r.liters : null }));
  const effs = history.filter((h) => h.kmpl !== null).map((h) => h.kmpl as number);
  const avgEff = effs.length ? effs.reduce((s, x) => s + x, 0) / effs.length : null;

  return (
    <>
      <PageHeader title={`Fuel Record ${f.id}`} description={`${vehicle?.registration} · ${formatDate(f.date)}`} breadcrumbs={[{ label: "Fuel", href: "/fuel" }, { label: f.id }]} />
      <div className="grid gap-6 xl:grid-cols-3">
        <Card title="Record Details" className="xl:col-span-2">
          <DetailList
            cols={3}
            items={[
              { label: "Vehicle", value: vehicle && <Link href={`/vehicles/${vehicle.id}`} className="text-brand-600 hover:underline">{vehicle.registration}</Link> },
              { label: "Driver", value: driver && <Link href={`/drivers/${driver.id}`} className="text-brand-600 hover:underline">{driver.name}</Link> },
              { label: "Date", value: formatDate(f.date) },
              { label: "Quantity", value: `${f.liters} L` },
              { label: "Price / L", value: `₹${f.pricePerLiter.toFixed(2)}` },
              { label: "Total", value: <span className="font-semibold">{formatCurrency(f.liters * f.pricePerLiter)}</span> },
              { label: "Odometer", value: `${formatNumber(f.odometerKm)} km` },
              { label: "Station", value: f.station },
              { label: "Payment Mode", value: f.paymentMode },
            ]}
          />
        </Card>
        <Card title="Efficiency">
          <p className="text-xs uppercase tracking-wide text-slate-500">Average for {vehicle?.registration}</p>
          <p className="mt-1 text-3xl font-semibold text-slate-900">{avgEff ? `${avgEff.toFixed(2)} km/L` : "—"}</p>
          <p className="mt-1 text-xs text-slate-500">Based on {history.length} fill-ups</p>
        </Card>
      </div>

      {history.length > 1 && (
        <Card title="Fuel Spend Trend" className="mt-6">
          <LineChart data={history.map((h) => ({ label: formatDate(h.date).slice(0, 6), value: Math.round(h.liters * h.pricePerLiter) }))} format={formatCurrency} />
        </Card>
      )}

      <Card title="Fuel History – this Vehicle" className="mt-6" bodyClassName="p-0">
        <table className="min-w-full divide-y divide-slate-100">
          <thead className="bg-slate-50"><tr><th className="th">Date</th><th className="th">Liters</th><th className="th">Odometer</th><th className="th">km/L</th><th className="th">Amount</th><th className="th">Station</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {[...history].reverse().map((h) => (
              <tr key={h.id} className={h.id === f.id ? "bg-brand-50/50" : ""}>
                <td className="td"><Link href={`/fuel/${h.id}`} className="text-brand-600 hover:underline">{formatDate(h.date)}</Link></td>
                <td className="td">{h.liters} L</td>
                <td className="td">{formatNumber(h.odometerKm)} km</td>
                <td className="td">{h.kmpl ? h.kmpl.toFixed(2) : "—"}</td>
                <td className="td">{formatCurrency(h.liters * h.pricePerLiter)}</td>
                <td className="td">{h.station}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}
