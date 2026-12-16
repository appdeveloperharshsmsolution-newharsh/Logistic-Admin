"use client";

import { Truck, Upload } from "lucide-react";
import { FormSection, FormShell, Input, Select, Textarea } from "@/components/form";
import { LinkTabs, PageHeader } from "@/components/ui";
import { settingsTabs } from "../tabs";

export default function CompanyProfilePage() {
  return (
    <>
      <PageHeader title="Settings" description="Manage your organisation and preferences" />
      <LinkTabs tabs={settingsTabs} active="/settings/company" />
      <FormShell submitLabel="Save Company Profile" successMessage="Company profile saved">
        <section className="card flex flex-wrap items-center gap-5 p-5">
          <span className="flex h-16 w-16 items-center justify-center rounded-xl bg-brand-600 text-white"><Truck className="h-8 w-8" /></span>
          <div>
            <p className="text-sm font-semibold text-slate-900">Company Logo</p>
            <p className="text-xs text-slate-500">PNG or SVG, at least 256×256. Shown on invoices and the sidebar.</p>
          </div>
          <label className="btn-secondary ml-auto cursor-pointer">
            <Upload className="h-4 w-4" /> Upload
            <input type="file" name="logo" accept="image/*" className="hidden" />
          </label>
        </section>
        <FormSection title="Business Details">
          <Input label="Company Name" name="name" required defaultValue="FleetFlow Logistics Pvt. Ltd." />
          <Input label="Brand / Display Name" name="brand" defaultValue="FleetFlow" />
          <Input label="GSTIN" name="gstin" defaultValue="27AABCF1234M1Z2" />
          <Input label="PAN" name="pan" defaultValue="AABCF1234M" />
          <Input label="CIN" name="cin" defaultValue="U60231PN2018PTC123456" />
          <Select label="Business Type" name="type" defaultValue="Transport & Logistics" options={["Transport & Logistics", "Courier", "Freight Forwarding", "Fleet Leasing"]} />
        </FormSection>
        <FormSection title="Contact">
          <Input label="Email" name="email" type="email" defaultValue="ops@fleetflow.in" />
          <Input label="Phone" name="phone" type="tel" defaultValue="+91 20 4000 1234" />
          <Input label="Website" name="website" defaultValue="https://fleetflow.in" />
          <Input label="Support Phone" name="support" type="tel" defaultValue="+91 1800 123 4567" />
          <Textarea label="Registered Address" name="address" defaultValue={"Office 501, Business Bay, Baner Road\nPune, Maharashtra 411045"} />
        </FormSection>
        <FormSection title="Bank Details (printed on invoices)">
          <Input label="Bank Name" name="bank" defaultValue="HDFC Bank" />
          <Input label="Account Number" name="account" defaultValue="50200012345678" />
          <Input label="IFSC" name="ifsc" defaultValue="HDFC0001234" />
          <Input label="UPI ID" name="upi" defaultValue="fleetflow@hdfcbank" />
        </FormSection>
      </FormShell>
    </>
  );
}
