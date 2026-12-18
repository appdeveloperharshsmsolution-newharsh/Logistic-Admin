import { PageHeader } from "@/components/ui";
import type { Page } from "@/lib/api";
import { serverApi } from "@/lib/api-server";
import type { Driver, Vehicle } from "@/lib/types";
import { VehicleForm } from "../../vehicle-form";

export const metadata = { title: "Edit Vehicle" };

export default async function EditVehiclePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [vehicle, drivers] = await Promise.all([
    serverApi<Vehicle>(`/vehicles/${encodeURIComponent(id)}`),
    serverApi<Page<Driver>>("/drivers?limit=500&sort=name"),
  ]);
  return (
    <>
      <PageHeader
        title={`Edit ${vehicle.registration}`}
        breadcrumbs={[{ label: "Vehicles", href: "/vehicles" }, { label: vehicle.registration, href: `/vehicles/${id}` }, { label: "Edit" }]}
      />
      <VehicleForm vehicle={vehicle} drivers={drivers.data} />
    </>
  );
}
