import { PageHeader } from "@/components/ui";
import { RouteForm } from "../route-form";

export const metadata = { title: "Create Route" };

export default function CreateRoutePage() {
  return (
    <>
      <PageHeader title="Create Route" breadcrumbs={[{ label: "Routes", href: "/routes" }, { label: "Create Route" }]} />
      <RouteForm />
    </>
  );
}
