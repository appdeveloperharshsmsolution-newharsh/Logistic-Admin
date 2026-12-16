import { PageHeader } from "@/components/ui";
import { VehicleForm } from "../vehicle-form";

export const metadata = { title: "Add Vehicle" };

export default function AddVehiclePage() {
  return (
    <>
      <PageHeader
        title="Add Vehicle"
        description="Register a new vehicle in the fleet"
        breadcrumbs={[{ label: "Vehicles", href: "/vehicles" }, { label: "Add Vehicle" }]}
      />
      <VehicleForm />
    </>
  );
}
