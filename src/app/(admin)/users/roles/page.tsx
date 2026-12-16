"use client";

import { useState } from "react";
import { CheckCircle2, Plus, ShieldCheck, Users } from "lucide-react";
import { PageHeader } from "@/components/ui";
import { permissionModules, roles as seed } from "@/lib/data";
import type { Role } from "@/lib/types";
import { cn } from "@/lib/utils";

const actions = ["view", "create", "edit", "delete"] as const;
type Action = (typeof actions)[number];

export default function RolesPermissionsPage() {
  const [roles, setRoles] = useState<Role[]>(seed);
  const [activeId, setActiveId] = useState(seed[0].id);
  const [saved, setSaved] = useState(false);
  const role = roles.find((r) => r.id === activeId)!;
  const locked = role.name === "Super Admin";

  const setPerms = (module: string, next: Action[]) =>
    setRoles(roles.map((r) => (r.id === activeId ? { ...r, permissions: { ...r.permissions, [module]: next } } : r)));

  const toggle = (module: string, a: Action) => {
    const cur = role.permissions[module] ?? [];
    let next = cur.includes(a) ? cur.filter((x) => x !== a) : [...cur, a];
    if (a !== "view" && next.includes(a) && !next.includes("view")) next = ["view", ...next]; // any write implies view
    if (a === "view" && !next.includes("view")) next = []; // removing view removes everything
    setPerms(module, next);
  };

  const addRole = () => {
    const id = `RL-${Date.now()}`;
    setRoles([...roles, { id, name: "New Role", description: "Describe this role", users: 0, permissions: {} }]);
    setActiveId(id);
  };

  return (
    <>
      <PageHeader
        title="Roles & Permissions"
        description="Control what each role can see and do"
        breadcrumbs={[{ label: "Users", href: "/users" }, { label: "Roles & Permissions" }]}
        actions={<button className="btn-primary" onClick={addRole}><Plus className="h-4 w-4" /> New Role</button>}
      />
      <div className="grid gap-6 xl:grid-cols-[280px_1fr]">
        <div className="card h-fit divide-y divide-slate-100">
          {roles.map((r) => (
            <button key={r.id} onClick={() => setActiveId(r.id)} className={cn("flex w-full items-start gap-3 px-4 py-3.5 text-left hover:bg-slate-50", r.id === activeId && "bg-brand-50/60")}>
              <ShieldCheck className={cn("mt-0.5 h-4 w-4", r.id === activeId ? "text-brand-600" : "text-slate-400")} />
              <span className="flex-1">
                <span className="block text-sm font-medium text-slate-900">{r.name}</span>
                <span className="block text-xs text-slate-500">{r.description}</span>
              </span>
              <span className="flex items-center gap-1 text-xs text-slate-500"><Users className="h-3 w-3" />{r.users}</span>
            </button>
          ))}
        </div>

        <div className="card">
          <div className="grid gap-4 border-b border-slate-100 p-5 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="rname">Role Name</label>
              <input id="rname" className="input" disabled={locked} value={role.name} onChange={(e) => setRoles(roles.map((r) => (r.id === activeId ? { ...r, name: e.target.value } : r)))} />
            </div>
            <div>
              <label className="label" htmlFor="rdesc">Description</label>
              <input id="rdesc" className="input" disabled={locked} value={role.description} onChange={(e) => setRoles(roles.map((r) => (r.id === activeId ? { ...r, description: e.target.value } : r)))} />
            </div>
          </div>
          {locked && <p className="mx-5 mt-4 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-700">Super Admin always has full access and cannot be edited.</p>}
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100">
              <thead>
                <tr>
                  <th className="th">Module</th>
                  {actions.map((a) => <th key={a} className="th text-center capitalize">{a}</th>)}
                  <th className="th text-center">All</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {permissionModules.map((m) => {
                  const cur = role.permissions[m] ?? [];
                  const all = actions.every((a) => cur.includes(a));
                  return (
                    <tr key={m} className="hover:bg-slate-50">
                      <td className="td font-medium">{m}</td>
                      {actions.map((a) => (
                        <td key={a} className="td text-center">
                          <input type="checkbox" className="h-4 w-4 rounded border-slate-300 accent-brand-600" disabled={locked} checked={cur.includes(a)} onChange={() => toggle(m, a)} aria-label={`${m} ${a}`} />
                        </td>
                      ))}
                      <td className="td text-center">
                        <input type="checkbox" className="h-4 w-4 rounded border-slate-300 accent-brand-600" disabled={locked} checked={all} onChange={() => setPerms(m, all ? [] : [...actions])} aria-label={`${m} all`} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-end gap-3 border-t border-slate-100 p-4">
            {saved && <span className="flex items-center gap-1 text-sm text-emerald-600"><CheckCircle2 className="h-4 w-4" /> Saved</span>}
            <button className="btn-primary" disabled={locked} onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }}>Save Permissions</button>
          </div>
        </div>
      </div>
    </>
  );
}
