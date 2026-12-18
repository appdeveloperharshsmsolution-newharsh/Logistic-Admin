"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Bell, ChevronDown, LogOut, Menu, Search, Settings, Truck, UserRound, X } from "lucide-react";
import { navGroups } from "@/lib/nav";
import { notifications } from "@/lib/data";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

interface Me {
  id: string;
  name: string;
  email: string;
  role: string;
}

function useMe() {
  const [me, setMe] = useState<Me | null>(null);
  useEffect(() => {
    api<Me>("/auth/me").then(setMe).catch(() => {}); // a 401 already redirects to /login
  }, []);
  return me;
}

const initials = (name: string) => name.split(/\s+/).map((p) => p[0]).join("").slice(0, 2).toUpperCase();

/** Longest nav href that prefixes the current path wins, so /users/roles doesn't also light up /users. */
function useActiveHref() {
  const pathname = usePathname();
  const hrefs = navGroups.flatMap((g) => g.items.flatMap((i) => [i.href, ...(i.children?.map((c) => c.href) ?? [])]));
  const matches = hrefs.filter((h) => pathname === h || pathname.startsWith(h + "/"));
  return { pathname, active: matches.sort((a, b) => b.length - a.length)[0] ?? "" };
}

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { active } = useActiveHref();
  return (
    <div className="flex h-full flex-col bg-sidebar text-slate-300">
      <Link href="/dashboard" className="flex h-16 items-center gap-2.5 px-5" onClick={onNavigate}>
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
          <Truck className="h-5 w-5" />
        </span>
        <span className="text-lg font-semibold tracking-tight text-white">FleetFlow</span>
      </Link>
      <nav className="flex-1 space-y-6 overflow-y-auto px-3 pb-6 pt-2">
        {navGroups.map((g) => (
          <div key={g.title}>
            <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">{g.title}</p>
            <ul className="space-y-0.5">
              {g.items.map((item) => {
                const childActive = item.children?.some((c) => c.href === active);
                const isActive = active === item.href || childActive;
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.children ? item.children[0].href : item.href}
                      onClick={onNavigate}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                        isActive ? "bg-white/10 text-white" : "hover:bg-white/5 hover:text-white",
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      {item.label}
                      {item.children && <ChevronDown className={cn("ml-auto h-3.5 w-3.5 transition-transform", isActive && "rotate-180")} />}
                    </Link>
                    {item.children && isActive && (
                      <ul className="ml-7 mt-0.5 space-y-0.5 border-l border-white/10 pl-3">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link
                              href={c.href}
                              onClick={onNavigate}
                              className={cn("block rounded-md px-2 py-1.5 text-[13px]", active === c.href ? "text-white" : "text-slate-400 hover:text-white")}
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  );
}

function useClickOutside(onOutside: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const h = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && onOutside();
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [onOutside]);
  return ref;
}

function Topbar({ onMenu }: { onMenu: () => void }) {
  const router = useRouter();
  const [openNotif, setOpenNotif] = useState(false);
  const [openUser, setOpenUser] = useState(false);
  const notifRef = useClickOutside(() => setOpenNotif(false));
  const userRef = useClickOutside(() => setOpenUser(false));
  const unread = notifications.filter((n) => !n.read);
  const me = useMe();

  const signOut = async () => {
    await api("/auth/logout", { method: "POST" }).catch(() => {});
    router.replace("/login");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 print:hidden items-center gap-4 border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-6">
      <button className="btn-ghost lg:hidden" onClick={onMenu} aria-label="Open menu">
        <Menu className="h-5 w-5" />
      </button>
      <div className="relative hidden max-w-md flex-1 md:block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input className="input bg-slate-50 pl-9" placeholder="Search vehicles, drivers, trips…" />
      </div>
      <div className="ml-auto flex items-center gap-2">
        <div className="relative" ref={notifRef}>
          <button className="btn-ghost relative" onClick={() => setOpenNotif(!openNotif)} aria-label="Notifications">
            <Bell className="h-5 w-5" />
            {unread.length > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white">
                {unread.length}
              </span>
            )}
          </button>
          {openNotif && (
            <div className="card absolute right-0 mt-2 w-80 overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                <span className="text-sm font-semibold">Notifications</span>
                <span className="text-xs text-slate-500">{unread.length} unread</span>
              </div>
              <ul className="max-h-80 divide-y divide-slate-100 overflow-y-auto">
                {notifications.slice(0, 4).map((n) => (
                  <li key={n.id}>
                    <Link href={n.link ?? "/notifications"} onClick={() => setOpenNotif(false)} className="block px-4 py-3 hover:bg-slate-50">
                      <p className={cn("text-sm", !n.read ? "font-semibold text-slate-900" : "text-slate-700")}>{n.title}</p>
                      <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">{n.message}</p>
                      <p className="mt-1 text-[11px] text-slate-400">{n.time}</p>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/notifications" onClick={() => setOpenNotif(false)} className="block border-t border-slate-100 py-2.5 text-center text-sm font-medium text-brand-600 hover:bg-slate-50">
                View all
              </Link>
            </div>
          )}
        </div>

        <div className="relative" ref={userRef}>
          <button className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-slate-100" onClick={() => setOpenUser(!openUser)}>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-sm font-semibold text-brand-700">{me ? initials(me.name) : ""}</span>
            <span className="hidden min-w-24 text-left sm:block">
              <span className="block text-sm font-medium text-slate-900">{me?.name ?? "…"}</span>
              <span className="block text-xs text-slate-500">{me?.role ?? ""}</span>
            </span>
            <ChevronDown className="h-4 w-4 text-slate-400" />
          </button>
          {openUser && (
            <div className="card absolute right-0 mt-2 w-52 py-1">
              <Link href="/settings/profile" onClick={() => setOpenUser(false)} className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-slate-50">
                <UserRound className="h-4 w-4" /> My Profile
              </Link>
              <Link href="/settings/general" onClick={() => setOpenUser(false)} className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-slate-50">
                <Settings className="h-4 w-4" /> Settings
              </Link>
              <button onClick={signOut} className="flex w-full items-center gap-2 border-t border-slate-100 px-4 py-2 text-left text-sm text-red-600 hover:bg-slate-50">
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export function AdminShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <div className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block print:hidden">
        <Sidebar />
      </aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/50" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-64">
            <button className="absolute right-3 top-4 z-10 text-slate-400 hover:text-white" onClick={() => setMobileOpen(false)} aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
            <Sidebar onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}
      <div className="lg:pl-64 print:pl-0">
        <Topbar onMenu={() => setMobileOpen(true)} />
        <main className="mx-auto max-w-[1400px] p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
