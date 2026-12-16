import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui";
import { expenses } from "@/lib/data";
import { ExpenseForm } from "../../expense-form";

export const metadata = { title: "Edit Expense" };

export default async function EditExpensePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const expense = expenses.find((e) => e.id === id);
  if (!expense) notFound();
  return (
    <>
      <PageHeader title={`Edit Expense ${expense.id}`} breadcrumbs={[{ label: "Expenses", href: "/expenses" }, { label: expense.id }, { label: "Edit" }]} />
      <ExpenseForm expense={expense} />
    </>
  );
}
