import { PageHeader } from "@/components/ui";
import { UserForm } from "../user-form";

export const metadata = { title: "Add User" };

export default function AddUserPage() {
  return (
    <>
      <PageHeader title="Add User" breadcrumbs={[{ label: "Users", href: "/users" }, { label: "Add User" }]} />
      <UserForm />
    </>
  );
}
