"use client";

import Link from "next/link";
import { Pencil, Plus, ShieldCheck } from "lucide-react";
import { DataTable } from "@/components/data-table";
import { Badge, PageHeader } from "@/components/ui";
import { roles, users } from "@/lib/data";

export default function UserListingPage() {
  return (
    <>
      <PageHeader
        title="Users"
        description="Admin panel users and their access"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Users" }]}
        actions={
          <>
            <Link href="/users/roles" className="btn-secondary"><ShieldCheck className="h-4 w-4" /> Roles & Permissions</Link>
            <Link href="/users/new" className="btn-primary"><Plus className="h-4 w-4" /> Add User</Link>
          </>
        }
      />
      <DataTable
        rows={users}
        exportName="users"
        rowHref={(u) => `/users/${u.id}/edit`}
        searchText={(u) => `${u.name} ${u.email} ${u.phone}`}
        searchPlaceholder="Search name or email…"
        filters={[
          { label: "Roles", options: roles.map((r) => r.name), match: (u, r) => u.role === r },
          { label: "Statuses", options: ["Active", "Inactive"], match: (u, s) => u.status === s },
        ]}
        columns={[
          {
            key: "name",
            header: "User",
            value: (u) => u.name,
            render: (u) => (
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-50 text-xs font-semibold text-violet-700">{u.name.split(" ").map((p) => p[0]).join("")}</span>
                <div><p className="font-medium text-slate-900">{u.name}</p><p className="text-xs text-slate-500">{u.email}</p></div>
              </div>
            ),
          },
          { key: "phone", header: "Phone" },
          { key: "role", header: "Role" },
          { key: "lastLogin", header: "Last Login" },
          { key: "status", header: "Status", value: (u) => u.status, render: (u) => <Badge status={u.status} /> },
          { key: "edit", header: "", value: () => "", render: (u) => <Link href={`/users/${u.id}/edit`} className="btn-ghost" aria-label="Edit"><Pencil className="h-4 w-4" /></Link> },
        ]}
      />
    </>
  );
}
