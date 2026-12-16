import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui";
import { getDriver } from "@/lib/data";
import { DriverForm } from "../../driver-form";

export const metadata = { title: "Edit Driver" };

export default async function EditDriverPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const driver = getDriver(id);
  if (!driver) notFound();
  return (
    <>
      <PageHeader
        title={`Edit ${driver.name}`}
        breadcrumbs={[{ label: "Drivers", href: "/drivers" }, { label: driver.name, href: `/drivers/${id}` }, { label: "Edit" }]}
      />
      <DriverForm driver={driver} />
    </>
  );
}
