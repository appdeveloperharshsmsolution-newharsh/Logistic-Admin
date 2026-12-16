import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui";
import { getVehicle } from "@/lib/data";
import { VehicleForm } from "../../vehicle-form";

export const metadata = { title: "Edit Vehicle" };

export default async function EditVehiclePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const vehicle = getVehicle(id);
  if (!vehicle) notFound();
  return (
    <>
      <PageHeader
        title={`Edit ${vehicle.registration}`}
        breadcrumbs={[{ label: "Vehicles", href: "/vehicles" }, { label: vehicle.registration, href: `/vehicles/${id}` }, { label: "Edit" }]}
      />
      <VehicleForm vehicle={vehicle} />
    </>
  );
}
