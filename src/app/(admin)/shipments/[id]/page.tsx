import Link from "next/link";
import { IndianRupee, MapPin, Package, Wallet } from "lucide-react";
import { Badge, Card, DetailList, PageHeader, StatCard } from "@/components/ui";
import { serverApi, serverList } from "@/lib/api-server";
import type { Driver, ShipmentContact, ShipmentDetail } from "@/lib/types";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { ShipmentActions } from "./actions";

export const metadata = { title: "Shipment Details" };

function ContactBlock({ label, c }: { label: string; c: ShipmentContact }) {
  return (
    <div className="flex gap-3">
      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
      <div className="text-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
        <p className="font-medium text-slate-900">{c.name} · {c.phone}</p>
        <p className="text-slate-600">{c.address}, {c.city}</p>
      </div>
    </div>
  );
}

export default async function ShipmentDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const s = await serverApi<ShipmentDetail>(`/shipments/${encodeURIComponent(id)}`);
  const drivers = await serverList<Driver>("/drivers?limit=500"); // empty without access to Drivers
  const choices = drivers.data.filter((d) => d.status !== "Suspended").map((d) => ({ id: d.id, name: d.name, phone: d.phone }));

  return (
    <>
      <PageHeader
        title={`Shipment ${s.id}`}
        description={`${s.fromCity} → ${s.toCity} · booked ${formatDateTime(s.createdAt)}`}
        breadcrumbs={[{ label: "Shipments", href: "/shipments" }, { label: s.id }]}
        actions={<Badge status={s.status} />}
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Customer Pays" value={formatCurrency(s.price)} icon={IndianRupee} hint={s.discount ? `${formatCurrency(s.discount)} off with ${s.promoCode}` : undefined} />
        <StatCard label="Driver Earns" value={formatCurrency(s.driverPay)} icon={Wallet} tone="green" />
        <StatCard label="Distance" value={`${s.distanceKm} km`} icon={MapPin} tone="violet" hint="Estimated from the cities" />
        <StatCard label="Package" value={`${s.weightKg} kg`} icon={Package} tone="amber" hint={`${s.packageType} · ${s.vehicleType}`} />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <Card title="Route">
            <div className="grid gap-5 sm:grid-cols-2">
              <ContactBlock label="Pickup" c={s.pickup} />
              <ContactBlock label="Deliver to" c={s.dropoff} />
            </div>
            {s.notes && <p className="mt-4 border-t border-slate-100 pt-4 text-sm text-slate-600">Instructions: {s.notes}</p>}
          </Card>

          <Card title="Details">
            <DetailList
              cols={3}
              items={[
                { label: "Service", value: s.express ? "Express" : "Standard" },
                { label: "Insurance", value: s.insurance ? "Yes" : "No" },
                { label: "Payment", value: s.paymentMethod },
                { label: "ETA", value: s.eta ?? "—" },
                { label: "Delivery OTP", value: <span className="font-mono tracking-widest">{s.deliveryOtp}</span> },
                { label: "Customer Rating", value: s.rating ? `${"★".repeat(s.rating)}${"☆".repeat(5 - s.rating)}` : "—" },
                { label: "Accepted", value: s.acceptedAt ? formatDateTime(s.acceptedAt) : "—" },
                { label: "Delivered", value: s.deliveredAt ? formatDateTime(s.deliveredAt) : "—" },
                { label: "Cancel Reason", value: s.cancelReason ?? "—" },
              ]}
            />
          </Card>

          <Card title="Tracking Timeline">
            <ol className="space-y-4">
              {s.events.map((e, i) => (
                <li key={i} className="flex gap-3">
                  <span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${e.status === "Cancelled" ? "bg-red-500" : "bg-brand-600"}`} />
                  <div className="text-sm">
                    <p className="font-medium text-slate-900">{e.status}</p>
                    <p className="text-slate-500">{e.note} · {formatDateTime(e.createdAt)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Card>

          <Card title="Chat between Customer and Driver" bodyClassName="p-0">
            <ul className="divide-y divide-slate-100">
              {s.messages.map((m) => (
                <li key={m.id} className="px-5 py-3 text-sm">
                  <span className={`mr-2 rounded px-1.5 py-0.5 text-[11px] font-semibold ${m.sender === "driver" ? "bg-blue-50 text-blue-700" : "bg-slate-100 text-slate-700"}`}>
                    {m.sender === "driver" ? s.driverName ?? "Driver" : s.customerName}
                  </span>
                  {m.body}
                  <span className="ml-2 text-xs text-slate-400">{formatDateTime(m.createdAt)}</span>
                </li>
              ))}
              {s.messages.length === 0 && <li className="px-5 py-3 text-sm text-slate-500">No messages</li>}
            </ul>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="Actions">
            <ShipmentActions id={s.id} status={s.status} driverId={s.driverId ?? null} drivers={choices} />
          </Card>
          <Card title="Customer">
            <Link href={`/customers/${s.customerId}`} className="block text-sm">
              <span className="block font-medium text-brand-600 hover:underline">{s.customerName}</span>
              <span className="block text-slate-500">{s.customerPhone}</span>
            </Link>
          </Card>
          <Card title="Driver">
            {s.driverId ? (
              <Link href={`/drivers/${s.driverId}`} className="block text-sm">
                <span className="block font-medium text-brand-600 hover:underline">{s.driverName}</span>
                <span className="block text-slate-500">{s.driverPhone}{s.driverVehicle ? ` · ${s.driverVehicle}` : ""}</span>
              </Link>
            ) : (
              <p className="text-sm text-slate-500">Not assigned yet. Drivers see this request in their app, or assign one under Actions.</p>
            )}
          </Card>
        </div>
      </div>
    </>
  );
}
