"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api, errorMessage } from "@/lib/api";
import type { ShipmentStatus } from "@/lib/types";

const FLOW: ShipmentStatus[] = ["Pending", "Picked Up", "In Transit", "Out for Delivery", "Delivered"];

export function ShipmentActions({
  id,
  status,
  driverId,
  drivers,
}: {
  id: string;
  status: ShipmentStatus;
  driverId: string | null;
  drivers: { id: string; name: string; phone: string }[];
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [choice, setChoice] = useState(driverId ?? "");
  const [reason, setReason] = useState("");

  const run = async (path: string, body: unknown, confirmText?: string) => {
    if (confirmText && !window.confirm(confirmText)) return;
    setBusy(true);
    setError("");
    try {
      await api(`/shipments/${encodeURIComponent(id)}/${path}`, { method: "PATCH", body });
      router.refresh();
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  const finished = status === "Delivered" || status === "Cancelled";
  const next = FLOW.slice(FLOW.indexOf(status) + 1);

  if (finished) return <p className="text-sm text-slate-500">This shipment is {status.toLowerCase()}. Nothing more to do.</p>;

  return (
    <div className="space-y-5">
      {status === "Pending" && (
        <div>
          <label htmlFor="driver" className="label">Driver</label>
          <div className="flex gap-2">
            <select id="driver" className="input" value={choice} onChange={(e) => setChoice(e.target.value)} disabled={busy}>
              <option value="">Unassigned (offer to all drivers)</option>
              {drivers.map((d) => (
                <option key={d.id} value={d.id}>{d.name} · {d.phone}</option>
              ))}
            </select>
            <button type="button" className="btn-primary shrink-0" disabled={busy || choice === (driverId ?? "")} onClick={() => run("assign", { driverId: choice || null })}>
              Save
            </button>
          </div>
          {drivers.length === 0 && <p className="mt-1 text-xs text-slate-500">You need access to Drivers to pick one.</p>}
        </div>
      )}

      <div>
        <p className="label">Move forward</p>
        {driverId ? (
          <div className="flex flex-wrap gap-2">
            {next.map((s) => (
              <button key={s} type="button" className={s === "Delivered" ? "btn-primary" : "btn-secondary"} disabled={busy}
                onClick={() => run("status", { status: s }, s === "Delivered" ? `Mark ${id} as delivered without the receiver's OTP?` : undefined)}>
                {s}
              </button>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500">Assign a driver first.</p>
        )}
      </div>

      <div>
        <label htmlFor="reason" className="label">Cancel shipment</label>
        <input id="reason" className="input" placeholder="Reason shown to the customer" value={reason} onChange={(e) => setReason(e.target.value)} disabled={busy} />
        <button type="button" className="btn-danger mt-2 w-full" disabled={busy}
          onClick={() => run("status", { status: "Cancelled", reason: reason || undefined }, `Cancel ${id}? Wallet payments are refunded automatically.`)}>
          Cancel Shipment
        </button>
      </div>

      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
