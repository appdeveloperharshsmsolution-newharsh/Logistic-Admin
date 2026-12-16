import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Circle } from "lucide-react";
import { Badge, Card, DetailList, PageHeader } from "@/components/ui";
import { getVehicle, maintenance } from "@/lib/data";
import { cn, formatCurrency, formatDate, formatNumber } from "@/lib/utils";
import { MaintenanceActions } from "./actions";

export const metadata = { title: "Maintenance Details" };

const steps = ["Scheduled", "In Progress", "Completed"] as const;

export default async function MaintenanceDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const m = maintenance.find((x) => x.id === id);
  if (!m) notFound();
  const vehicle = getVehicle(m.vehicleId);
  const stepIdx = m.status === "Overdue" ? 0 : steps.indexOf(m.status);
  const history = maintenance.filter((x) => x.vehicleId === m.vehicleId && x.id !== m.id);

  return (
    <>
      <PageHeader
        title={m.type}
        description={`${m.id} · ${vehicle?.registration}`}
        breadcrumbs={[{ label: "Maintenance", href: "/maintenance" }, { label: m.id }]}
        actions={<><Badge status={m.status} /><MaintenanceActions status={m.status} /></>}
      />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <Card title="Status">
            <ol className="flex items-center">
              {steps.map((s, i) => (
                <li key={s} className="flex flex-1 items-center">
                  <div className="flex flex-col items-center gap-1">
                    {i <= stepIdx ? <CheckCircle2 className="h-6 w-6 text-emerald-500" /> : <Circle className="h-6 w-6 text-slate-300" />}
                    <span className={cn("text-xs", i <= stepIdx ? "font-medium text-slate-900" : "text-slate-500")}>{s}</span>
                  </div>
                  {i < steps.length - 1 && <div className={cn("mx-2 h-0.5 flex-1", i < stepIdx ? "bg-emerald-500" : "bg-slate-200")} />}
                </li>
              ))}
            </ol>
            {m.status === "Overdue" && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">This service is overdue. It was due on {formatDate(m.scheduledDate)}.</p>}
          </Card>
          <Card title="Service Details">
            <DetailList
              items={[
                { label: "Service Type", value: m.type },
                { label: "Vendor", value: m.vendor },
                { label: "Scheduled Date", value: formatDate(m.scheduledDate) },
                { label: "Completed Date", value: formatDate(m.completedDate) },
                { label: "Odometer at Service", value: `${formatNumber(m.odometerKm)} km` },
                { label: "Cost", value: formatCurrency(m.cost) },
                { label: "Description", value: m.description },
              ]}
            />
          </Card>
        </div>
        <div className="space-y-6">
          <Card title="Vehicle">
            {vehicle && (
              <Link href={`/vehicles/${vehicle.id}`}>
                <p className="text-sm font-medium text-brand-600 hover:underline">{vehicle.registration}</p>
                <p className="text-xs text-slate-500">{vehicle.make} {vehicle.model} · {formatNumber(vehicle.odometerKm)} km</p>
              </Link>
            )}
          </Card>
          <Card title="Other Services for this Vehicle" bodyClassName="p-0">
            <ul className="divide-y divide-slate-100">
              {history.map((h) => (
                <li key={h.id}>
                  <Link href={`/maintenance/${h.id}`} className="flex items-center justify-between px-5 py-3 hover:bg-slate-50">
                    <span><span className="block text-sm">{h.type}</span><span className="text-xs text-slate-500">{formatDate(h.scheduledDate)}</span></span>
                    <Badge status={h.status} />
                  </Link>
                </li>
              ))}
              {history.length === 0 && <li className="px-5 py-3 text-sm text-slate-500">No other records</li>}
            </ul>
          </Card>
        </div>
      </div>
    </>
  );
}
