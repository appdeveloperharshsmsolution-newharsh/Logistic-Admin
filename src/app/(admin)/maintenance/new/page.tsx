import { PageHeader } from "@/components/ui";
import { MaintenanceForm } from "../maintenance-form";

export const metadata = { title: "Schedule Maintenance" };

export default async function ScheduleMaintenancePage({ searchParams }: { searchParams: Promise<{ vehicle?: string }> }) {
  const { vehicle } = await searchParams;
  return (
    <>
      <PageHeader title="Schedule Maintenance" breadcrumbs={[{ label: "Maintenance", href: "/maintenance" }, { label: "Schedule" }]} />
      <MaintenanceForm vehicleId={vehicle} />
    </>
  );
}
