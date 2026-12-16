"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Gauge, MapPin, Navigation, Phone, Radio, Search, Truck } from "lucide-react";
import { Badge, Card, PageHeader, Progress } from "@/components/ui";
import { getDriver, getRoute, getVehicle, trips, vehicles } from "@/lib/data";
import { cn } from "@/lib/utils";

/**
 * Schematic live map. Positions are simulated from trip progress.
 * TODO: replace with Google Maps / Mapbox / Leaflet fed by GPS telematics (WebSocket).
 */
const CITY: Record<string, [number, number]> = {
  "Pune, MH": [30, 64], "Mumbai, MH": [22, 60], "Ahmedabad, GJ": [20, 42], "Bengaluru, KA": [38, 84],
  "Chennai, TN": [52, 83], "New Delhi, DL": [40, 18], "Jaipur, RJ": [32, 28], "Hyderabad, TS": [44, 66],
};

export default function LiveTrackingPage() {
  const live = trips.filter((t) => t.status === "In Transit" || t.status === "Delayed");
  const parked = vehicles.filter((v) => !live.some((t) => t.vehicleId === v.id) && v.status !== "Inactive");
  const [progress, setProgress] = useState<Record<string, number>>(() => Object.fromEntries(live.map((t) => [t.id, t.progress])));
  const [selected, setSelected] = useState(live[0]?.id ?? "");
  const [query, setQuery] = useState("");
  const [lastUpdate, setLastUpdate] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => {
      setProgress((p) => Object.fromEntries(Object.entries(p).map(([k, v]) => [k, Math.min(99, v + Math.random() * 1.5)])));
      setLastUpdate(0);
    }, 4000);
    const tick = setInterval(() => setLastUpdate((s) => s + 1), 1000);
    return () => { clearInterval(iv); clearInterval(tick); };
  }, []);

  const pos = (tripId: string): [number, number] => {
    const t = live.find((x) => x.id === tripId)!;
    const r = getRoute(t.routeId)!;
    const a = CITY[r.origin] ?? [50, 50];
    const b = CITY[r.destination] ?? [50, 50];
    const f = (progress[tripId] ?? 0) / 100;
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  };

  const list = useMemo(
    () => live.filter((t) => `${t.id} ${getVehicle(t.vehicleId)?.registration} ${getDriver(t.driverId)?.name}`.toLowerCase().includes(query.toLowerCase())),
    [query, live],
  );
  const sel = live.find((t) => t.id === selected);

  return (
    <>
      <PageHeader
        title="Live Tracking"
        description="Real-time position of vehicles on the road"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Live Tracking" }]}
        actions={
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            <Radio className="h-3.5 w-3.5 animate-pulse" /> Live · updated {lastUpdate}s ago
          </span>
        }
      />
      <div className="grid gap-6 xl:grid-cols-[320px_1fr]">
        <Card bodyClassName="p-0" className="flex max-h-[680px] flex-col">
          <div className="border-b border-slate-100 p-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input className="input pl-9" placeholder="Search vehicle or driver" value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            <p className="px-4 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">On the road ({list.length})</p>
            {list.map((t) => (
              <button key={t.id} onClick={() => setSelected(t.id)} className={cn("block w-full border-l-2 px-4 py-3 text-left hover:bg-slate-50", selected === t.id ? "border-brand-600 bg-brand-50/50" : "border-transparent")}>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-900">{getVehicle(t.vehicleId)?.registration}</span>
                  <Badge status={t.status} />
                </div>
                <p className="mt-0.5 text-xs text-slate-500">{getDriver(t.driverId)?.name} · {getRoute(t.routeId)?.name}</p>
                <div className="mt-2 flex items-center gap-2"><Progress value={progress[t.id]} /><span className="text-[11px]">{Math.round(progress[t.id])}%</span></div>
              </button>
            ))}
            <p className="px-4 pb-1 pt-4 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Parked / Idle ({parked.length})</p>
            {parked.map((v) => (
              <Link key={v.id} href={`/vehicles/${v.id}`} className="flex items-center justify-between px-4 py-2.5 hover:bg-slate-50">
                <span className="text-sm text-slate-700">{v.registration}</span>
                <Badge status={v.status} />
              </Link>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <div className="card relative h-[460px] overflow-hidden bg-[#eef3f8]">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
              <defs>
                <pattern id="grid" width="5" height="5" patternUnits="userSpaceOnUse">
                  <path d="M5 0H0V5" fill="none" stroke="#dbe4ee" strokeWidth="0.15" />
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid)" />
              {live.map((t) => {
                const r = getRoute(t.routeId)!;
                const a = CITY[r.origin], b = CITY[r.destination];
                if (!a || !b) return null;
                return <line key={t.id} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={t.id === selected ? "#2f7cf6" : "#94a3b8"} strokeWidth={t.id === selected ? 0.6 : 0.3} strokeDasharray="1 0.8" />;
              })}
            </svg>
            {Object.entries(CITY).map(([name, [x, y]]) => (
              <div key={name} className="absolute -translate-x-1/2 -translate-y-1/2 text-[10px] font-medium text-slate-500" style={{ left: `${x}%`, top: `${y}%` }}>
                <span className="mx-auto mb-0.5 block h-1.5 w-1.5 rounded-full bg-slate-400" />
                {name.split(",")[0]}
              </div>
            ))}
            {live.map((t) => {
              const [x, y] = pos(t.id);
              return (
                <button
                  key={t.id}
                  onClick={() => setSelected(t.id)}
                  className={cn("absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-lg transition-all duration-1000",
                    t.id === selected ? "h-9 w-9 bg-brand-600 ring-4 ring-brand-200" : t.status === "Delayed" ? "h-7 w-7 bg-amber-500" : "h-7 w-7 bg-slate-700")}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  title={getVehicle(t.vehicleId)?.registration}
                >
                  <Truck className="h-4 w-4 text-white" />
                </button>
              );
            })}
            <p className="absolute bottom-3 left-3 rounded bg-white/80 px-2 py-1 text-[10px] text-slate-500">Schematic view · connect a map provider for live GPS</p>
          </div>

          {sel && (
            <Card title={`${getVehicle(sel.vehicleId)?.registration} · ${sel.id}`} actions={<Link href={`/trips/${sel.id}`} className="text-sm font-medium text-brand-600 hover:underline">Trip details</Link>}>
              <div className="grid gap-4 sm:grid-cols-4">
                <div className="flex items-center gap-3"><Navigation className="h-5 w-5 text-brand-500" /><div><p className="text-xs text-slate-500">Route</p><p className="text-sm font-medium">{getRoute(sel.routeId)?.name}</p></div></div>
                <div className="flex items-center gap-3"><Gauge className="h-5 w-5 text-violet-500" /><div><p className="text-xs text-slate-500">Speed</p><p className="text-sm font-medium">{sel.status === "Delayed" ? 18 : 54} km/h</p></div></div>
                <div className="flex items-center gap-3"><MapPin className="h-5 w-5 text-emerald-500" /><div><p className="text-xs text-slate-500">Remaining</p><p className="text-sm font-medium">{Math.round((getRoute(sel.routeId)!.distanceKm * (100 - progress[sel.id])) / 100)} km</p></div></div>
                <div className="flex items-center gap-3"><Phone className="h-5 w-5 text-amber-500" /><div><p className="text-xs text-slate-500">{getDriver(sel.driverId)?.name}</p><p className="text-sm font-medium">{getDriver(sel.driverId)?.phone}</p></div></div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
