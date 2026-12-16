"use client";

import Link from "next/link";
import { useState } from "react";
import { AlertTriangle, BellOff, CheckCheck, CheckCircle2, Info, Trash2, TriangleAlert } from "lucide-react";
import { PageHeader } from "@/components/ui";
import { notifications as seed } from "@/lib/data";
import type { Notification } from "@/lib/types";
import { cn } from "@/lib/utils";

const icon = {
  alert: { I: AlertTriangle, c: "bg-red-50 text-red-600" },
  warning: { I: TriangleAlert, c: "bg-amber-50 text-amber-600" },
  success: { I: CheckCircle2, c: "bg-emerald-50 text-emerald-600" },
  info: { I: Info, c: "bg-blue-50 text-blue-600" },
};

const tabs = ["All", "Unread", "Alerts", "Warnings", "Info"] as const;

export default function NotificationsPage() {
  const [items, setItems] = useState<Notification[]>(seed);
  const [tab, setTab] = useState<(typeof tabs)[number]>("All");

  const visible = items.filter((n) =>
    tab === "All" ? true : tab === "Unread" ? !n.read : tab === "Alerts" ? n.type === "alert" : tab === "Warnings" ? n.type === "warning" : n.type === "info" || n.type === "success",
  );
  const unread = items.filter((n) => !n.read).length;

  return (
    <>
      <PageHeader
        title="Notifications"
        description={`${unread} unread`}
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Notifications" }]}
        actions={
          <>
            <button className="btn-secondary" disabled={!unread} onClick={() => setItems(items.map((n) => ({ ...n, read: true })))}>
              <CheckCheck className="h-4 w-4" /> Mark all read
            </button>
            <Link href="/settings/general#notifications" className="btn-secondary">Preferences</Link>
          </>
        }
      />
      <div className="mb-4 flex gap-1 overflow-x-auto">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={cn("rounded-full px-3.5 py-1.5 text-sm font-medium", tab === t ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100")}>
            {t}
            {t === "Unread" && unread > 0 && <span className="ml-1.5 rounded-full bg-red-500 px-1.5 text-[11px] text-white">{unread}</span>}
          </button>
        ))}
      </div>
      <div className="card divide-y divide-slate-100">
        {visible.length === 0 && (
          <div className="flex flex-col items-center py-16 text-center text-slate-500">
            <BellOff className="h-8 w-8 text-slate-300" />
            <p className="mt-3 text-sm">You&apos;re all caught up.</p>
          </div>
        )}
        {visible.map((n) => {
          const { I, c } = icon[n.type];
          return (
            <div key={n.id} className={cn("group flex items-start gap-4 px-5 py-4", !n.read && "bg-brand-50/40")}>
              <span className={cn("rounded-lg p-2", c)}><I className="h-4 w-4" /></span>
              <Link
                href={n.link ?? "#"}
                onClick={() => setItems(items.map((x) => (x.id === n.id ? { ...x, read: true } : x)))}
                className="min-w-0 flex-1"
              >
                <p className={cn("text-sm", n.read ? "text-slate-700" : "font-semibold text-slate-900")}>{n.title}</p>
                <p className="mt-0.5 text-sm text-slate-500">{n.message}</p>
                <p className="mt-1 text-xs text-slate-400">{n.time}</p>
              </Link>
              <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                {!n.read && (
                  <button className="btn-ghost text-xs" onClick={() => setItems(items.map((x) => (x.id === n.id ? { ...x, read: true } : x)))}>Mark read</button>
                )}
                <button className="btn-ghost text-red-600" onClick={() => setItems(items.filter((x) => x.id !== n.id))} aria-label="Delete">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              {!n.read && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-600" />}
            </div>
          );
        })}
      </div>
    </>
  );
}
