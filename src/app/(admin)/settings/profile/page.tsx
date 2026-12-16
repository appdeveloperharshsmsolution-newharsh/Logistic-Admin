"use client";

import { useState } from "react";
import { CheckCircle2, Laptop, LogOut, Smartphone } from "lucide-react";
import { FormSection, FormShell, Input, Toggle } from "@/components/form";
import { Card, LinkTabs, PageHeader } from "@/components/ui";
import { settingsTabs } from "../tabs";

const sessions = [
  { id: "s1", device: "Chrome on Windows", location: "Pune, IN", last: "Active now", current: true, icon: Laptop },
  { id: "s2", device: "Safari on iPhone", location: "Mumbai, IN", last: "2 hours ago", current: false, icon: Smartphone },
  { id: "s3", device: "Edge on Windows", location: "Pune, IN", last: "3 days ago", current: false, icon: Laptop },
];

export default function ProfileSecurityPage() {
  const [active, setActive] = useState(sessions);
  const [pwdMsg, setPwdMsg] = useState("");

  const changePassword = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("next") !== fd.get("confirm")) return setPwdMsg("Passwords do not match.");
    if (String(fd.get("next")).length < 8) return setPwdMsg("New password must be at least 8 characters.");
    setPwdMsg("ok");
    e.currentTarget.reset();
  };

  return (
    <>
      <PageHeader title="Settings" description="Manage your organisation and preferences" />
      <LinkTabs tabs={settingsTabs} active="/settings/profile" />
      <div className="space-y-6">
        <FormShell submitLabel="Save Profile" successMessage="Profile updated">
          <section className="card flex items-center gap-5 p-5">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-xl font-semibold text-brand-700">AD</span>
            <div>
              <p className="font-semibold text-slate-900">Anita Desai</p>
              <p className="text-sm text-slate-500">Super Admin · anita@fleetflow.in</p>
            </div>
            <label className="btn-secondary ml-auto cursor-pointer">
              Change Photo <input type="file" name="avatar" accept="image/*" className="hidden" />
            </label>
          </section>
          <FormSection title="Personal Information">
            <Input label="Full Name" name="name" defaultValue="Anita Desai" required />
            <Input label="Email" name="email" type="email" defaultValue="anita@fleetflow.in" required />
            <Input label="Phone" name="phone" type="tel" defaultValue="+91 98200 00001" />
            <Input label="Designation" name="designation" defaultValue="Operations Head" />
          </FormSection>
        </FormShell>

        <form onSubmit={changePassword}>
          <FormSection title="Change Password">
            <Input label="Current Password" name="current" type="password" required full />
            <Input label="New Password" name="next" type="password" required />
            <Input label="Confirm New Password" name="confirm" type="password" required />
            <div className="flex items-center justify-end gap-3 sm:col-span-2">
              {pwdMsg === "ok" ? (
                <span className="flex items-center gap-1 text-sm text-emerald-600"><CheckCircle2 className="h-4 w-4" /> Password changed</span>
              ) : (
                pwdMsg && <span className="text-sm text-red-600">{pwdMsg}</span>
              )}
              <button type="submit" className="btn-primary">Update Password</button>
            </div>
          </FormSection>
        </form>

        <FormSection title="Two-Factor Authentication">
          <Toggle label="Authenticator app" name="totp" defaultChecked description="Use Google Authenticator, Authy or similar" />
          <Toggle label="SMS one-time passcode" name="sms2fa" description="Backup method sent to your phone" />
          <Toggle label="Email me on new sign-ins" name="loginAlert" defaultChecked />
        </FormSection>

        <Card
          title="Active Sessions"
          bodyClassName="p-0"
          actions={
            <button className="btn-ghost text-sm text-red-600" onClick={() => setActive(active.filter((s) => s.current))} disabled={active.length <= 1}>
              Sign out all other sessions
            </button>
          }
        >
          <ul className="divide-y divide-slate-100">
            {active.map((s) => (
              <li key={s.id} className="flex items-center gap-4 px-5 py-4">
                <s.icon className="h-5 w-5 text-slate-400" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-900">{s.device} {s.current && <span className="ml-2 rounded-full bg-emerald-50 px-2 py-0.5 text-xs text-emerald-700">This device</span>}</p>
                  <p className="text-xs text-slate-500">{s.location} · {s.last}</p>
                </div>
                {!s.current && (
                  <button className="btn-ghost text-red-600" onClick={() => setActive(active.filter((x) => x.id !== s.id))}>
                    <LogOut className="h-4 w-4" /> Revoke
                  </button>
                )}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
