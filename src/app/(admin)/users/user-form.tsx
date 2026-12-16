"use client";

import { FormSection, FormShell, Input, Select, Toggle } from "@/components/form";
import { roles } from "@/lib/data";
import type { User } from "@/lib/types";

export function UserForm({ user }: { user?: User }) {
  const u = user;
  return (
    <FormShell submitLabel={u ? "Update User" : "Create User"} cancelHref="/users" redirectTo="/users" successMessage={u ? "User updated" : "User created & invite sent"}>
      <FormSection title="Account">
        <Input label="Full Name" name="name" required defaultValue={u?.name} />
        <Input label="Email" name="email" type="email" required defaultValue={u?.email} />
        <Input label="Phone" name="phone" type="tel" defaultValue={u?.phone} />
        <Select label="Role" name="role" required defaultValue={u?.role} options={roles.map((r) => r.name)} hint="Permissions are managed under Roles & Permissions" />
        <Select label="Status" name="status" defaultValue={u?.status ?? "Active"} options={["Active", "Inactive"]} />
      </FormSection>
      <FormSection title={u ? "Security" : "Invitation"}>
        {u ? (
          <>
            <Toggle label="Force password reset on next login" name="forceReset" />
            <Toggle label="Require two-factor authentication" name="require2fa" defaultChecked />
          </>
        ) : (
          <>
            <Toggle label="Send invitation email" name="sendInvite" defaultChecked description="User sets their own password from the email link" />
            <Toggle label="Require two-factor authentication" name="require2fa" defaultChecked />
          </>
        )}
      </FormSection>
    </FormShell>
  );
}
