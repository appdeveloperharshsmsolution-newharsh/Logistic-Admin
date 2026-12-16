import { PageHeader } from "@/components/ui";
import { DriverForm } from "../driver-form";

export const metadata = { title: "Add Driver" };

export default function AddDriverPage() {
  return (
    <>
      <PageHeader title="Add Driver" description="Onboard a new driver" breadcrumbs={[{ label: "Drivers", href: "/drivers" }, { label: "Add Driver" }]} />
      <DriverForm />
    </>
  );
}
