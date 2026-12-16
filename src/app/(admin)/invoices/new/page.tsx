import { PageHeader } from "@/components/ui";
import { InvoiceEditor } from "../invoice-editor";

export const metadata = { title: "Create Invoice" };

export default async function CreateInvoicePage({ searchParams }: { searchParams: Promise<{ trip?: string }> }) {
  const { trip } = await searchParams;
  return (
    <>
      <PageHeader title="Create Invoice" breadcrumbs={[{ label: "Invoices", href: "/invoices" }, { label: "Create Invoice" }]} />
      <InvoiceEditor tripId={trip} />
    </>
  );
}
