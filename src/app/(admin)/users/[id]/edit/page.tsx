import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui";
import { users } from "@/lib/data";
import { UserForm } from "../../user-form";

export const metadata = { title: "Edit User" };

export default async function EditUserPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = users.find((u) => u.id === id);
  if (!user) notFound();
  return (
    <>
      <PageHeader title={`Edit ${user.name}`} description={`Last login ${user.lastLogin}`} breadcrumbs={[{ label: "Users", href: "/users" }, { label: user.name }, { label: "Edit" }]} />
      <UserForm user={user} />
    </>
  );
}
