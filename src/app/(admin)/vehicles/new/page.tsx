import { PageHeader } from "@/components/ui";
import type { Page } from "@/lib/api";
import { serverApi } from "@/lib/api-server";
import type { Driver } from "@/lib/types";
import { VehicleForm } from "../vehicle-form";

export const metadata = { title: "Add Vehicle" };

export default async function AddVehiclePage() {
  const drivers = await serverApi<Page<Driver>>("/drivers?limit=500&sort=name");
  return (
    <>
      <PageHeader
        title="Add Vehicle"
        description="Register a new vehicle in the fleet"
        breadcrumbs={[{ label: "Vehicles", href: "/vehicles" }, { label: "Add Vehicle" }]}
      />
      <VehicleForm drivers={drivers.data} />
    </>
  );
}
