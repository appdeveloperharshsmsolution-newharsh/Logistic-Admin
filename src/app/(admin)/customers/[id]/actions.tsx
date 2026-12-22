"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api, errorMessage } from "@/lib/api";

export function CustomerActions({ id, status }: { id: string; status: "Active" | "Blocked" }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  const run = async (fn: () => Promise<unknown>) => {
    setBusy(true);
    setError("");
    try {
      await fn();
      router.refresh();
      return true;
    } catch (e) {
      setError(errorMessage(e));
      return false;
    } finally {
      setBusy(false);
    }
  };

  const toggle = () => {
    const next = status === "Active" ? "Blocked" : "Active";
    if (next === "Blocked" && !window.confirm("Block this customer? They are signed out of the app and cannot log in.")) return;
    run(() => api(`/customers/${encodeURIComponent(id)}`, { method: "PATCH", body: { status: next } }));
  };

  const adjust = async (e: React.FormEvent) => {
    e.preventDefault();
    const n = Number(amount);
    if (!Number.isInteger(n) || n === 0) return setError("Enter a whole amount, negative to take money out.");
    if (!note.trim()) return setError("Add a note explaining the change.");
    if (await run(() => api(`/customers/${encodeURIComponent(id)}/wallet`, { body: { amount: n, note: note.trim() } }))) {
      setAmount("");
      setNote("");
    }
  };

  return (
    <div className="space-y-5">
      <form onSubmit={adjust} className="space-y-2">
        <p className="label">Adjust wallet</p>
        <input className="input" type="number" step="1" placeholder="Amount in ₹, e.g. 200 or -200" value={amount} onChange={(e) => setAmount(e.target.value)} disabled={busy} />
        <input className="input" placeholder="Note, e.g. Goodwill credit for late delivery" value={note} onChange={(e) => setNote(e.target.value)} disabled={busy} />
        <button type="submit" className="btn-secondary w-full" disabled={busy}>Apply</button>
      </form>
      <button type="button" className={status === "Active" ? "btn-danger w-full" : "btn-primary w-full"} disabled={busy} onClick={toggle}>
        {status === "Active" ? "Block Customer" : "Unblock Customer"}
      </button>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
