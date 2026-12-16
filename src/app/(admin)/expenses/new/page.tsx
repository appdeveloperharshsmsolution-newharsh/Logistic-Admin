import { PageHeader } from "@/components/ui";
import { ExpenseForm } from "../expense-form";

export const metadata = { title: "Add Expense" };

export default async function AddExpensePage({ searchParams }: { searchParams: Promise<{ trip?: string }> }) {
  const { trip } = await searchParams;
  return (
    <>
      <PageHeader title="Add Expense" breadcrumbs={[{ label: "Expenses", href: "/expenses" }, { label: "Add Expense" }]} />
      <ExpenseForm tripId={trip} />
    </>
  );
}
