"use client";

import { FormShell, Input, Select, Toggle } from "@/components/form";
import { LinkTabs, PageHeader } from "@/components/ui";
import { settingsTabs } from "../tabs";

function Section({ id, title, description, children }: { id?: string; title: string; description?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="card scroll-mt-24">
      <header className="border-b border-slate-100 px-5 py-3.5">
        <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
        {description && <p className="mt-0.5 text-xs text-slate-500">{description}</p>}
      </header>
      <div className="grid gap-5 p-5 sm:grid-cols-2">{children}</div>
    </section>
  );
}

export default function GeneralSettingsPage() {
  return (
    <>
      <PageHeader title="Settings" description="Manage your organisation and preferences" />
      <LinkTabs tabs={settingsTabs} active="/settings/general" />
      <FormShell submitLabel="Save Settings" successMessage="Settings saved">
        <Section title="Localization">
          <Select label="Currency" name="currency" defaultValue="INR" options={[{ value: "INR", label: "INR – Indian Rupee (₹)" }, { value: "USD", label: "USD – US Dollar ($)" }, { value: "AED", label: "AED – UAE Dirham" }]} />
          <Select label="Timezone" name="timezone" defaultValue="Asia/Kolkata" options={["Asia/Kolkata", "Asia/Dubai", "UTC", "Europe/London"]} />
          <Select label="Date Format" name="dateFormat" defaultValue="DD MMM YYYY" options={["DD MMM YYYY", "DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"]} />
          <Select label="Language" name="language" defaultValue="English" options={["English", "Hindi", "Marathi"]} />
          <Select label="Distance Unit" name="distance" defaultValue="Kilometers" options={["Kilometers", "Miles"]} />
          <Select label="Fuel Unit" name="fuelUnit" defaultValue="Liters" options={["Liters", "Gallons"]} />
        </Section>
        <Section title="Operations">
          <Input label="Default GST on Invoices (%)" name="gst" type="number" defaultValue={12} />
          <Input label="Invoice Number Prefix" name="invPrefix" defaultValue="INV-2026-" />
          <Input label="Default Payment Terms (days)" name="terms" type="number" defaultValue={15} />
          <Input label="Trip Delay Threshold (minutes)" name="delay" type="number" defaultValue={60} hint="Trips running later than this are flagged Delayed" />
          <Input label="Document Expiry Warning (days)" name="expiry" type="number" defaultValue={30} />
          <Input label="GPS Refresh Interval (seconds)" name="gps" type="number" defaultValue={15} />
        </Section>
        <Section id="notifications" title="Notifications" description="Choose which events send alerts to admins">
          <Toggle label="Trip delayed" name="n_delay" defaultChecked description="When a trip crosses the delay threshold" />
          <Toggle label="Document expiry" name="n_expiry" defaultChecked description="Insurance, fitness, permits and driver licences" />
          <Toggle label="Maintenance due / overdue" name="n_maint" defaultChecked />
          <Toggle label="Payment received" name="n_payment" defaultChecked />
          <Toggle label="Expense submitted for approval" name="n_expense" />
          <Toggle label="Email digest (daily summary)" name="n_digest" defaultChecked />
          <Toggle label="SMS alerts for critical events" name="n_sms" />
        </Section>
      </FormShell>
    </>
  );
}
