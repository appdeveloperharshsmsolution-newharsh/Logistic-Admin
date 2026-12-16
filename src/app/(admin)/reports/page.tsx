import Link from "next/link";
import { ArrowRight, BarChart3, IndianRupee, Navigation, Truck, UserRound } from "lucide-react";
import { BarChart, LineChart } from "@/components/charts";
import { Card, LinkTabs, PageHeader, StatCard } from "@/components/ui";
import { monthlyStats } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { ReportToolbar } from "./report-toolbar";
import { reportTabs } from "./tabs";

export const metadata = { title: "Reports" };

const cards = [
  { title: "Vehicle Reports", desc: "Utilization, mileage, fuel efficiency and cost per vehicle", href: "/reports/vehicles", icon: Truck },
  { title: "Driver Reports", desc: "Trips, ratings, on-time performance and claims", href: "/reports/drivers", icon: UserRound },
  { title: "Trip Reports", desc: "Volume, delivery status and route performance", href: "/reports/trips", icon: Navigation },
  { title: "Financial Reports", desc: "Revenue, expenses, profit and receivables", href: "/reports/financial", icon: IndianRupee },
];

export default function ReportsOverviewPage() {
  const revenue = monthlyStats.reduce((s, m) => s + m.revenue, 0);
  const expenses = monthlyStats.reduce((s, m) => s + m.expenses, 0);
  const tripsCount = monthlyStats.reduce((s, m) => s + m.trips, 0);
  return (
    <>
      <PageHeader title="Reports & Analytics" description="Performance across the last 6 months" actions={<ReportToolbar />} />
      <LinkTabs tabs={reportTabs} active="/reports" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Revenue" value={formatCurrency(revenue)} icon={IndianRupee} tone="green" />
        <StatCard label="Expenses" value={formatCurrency(expenses)} icon={IndianRupee} tone="red" />
        <StatCard label="Net Profit" value={formatCurrency(revenue - expenses)} icon={BarChart3} tone="violet" hint={`${(((revenue - expenses) / revenue) * 100).toFixed(1)}% margin`} />
        <StatCard label="Trips" value={tripsCount} icon={Navigation} />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card title="Revenue vs Expenses">
          <BarChart data={monthlyStats.map((m) => ({ label: m.month, values: [m.revenue, m.expenses] }))} series={["Revenue", "Expenses"]} format={formatCurrency} />
        </Card>
        <Card title="Trip Volume">
          <LineChart data={monthlyStats.map((m) => ({ label: m.month, value: m.trips }))} />
        </Card>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <Link key={c.href} href={c.href} className="card group p-5 hover:border-brand-200">
            <c.icon className="h-6 w-6 text-brand-600" />
            <p className="mt-3 font-semibold text-slate-900">{c.title}</p>
            <p className="mt-1 text-sm text-slate-500">{c.desc}</p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand-600">Open <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></span>
          </Link>
        ))}
      </div>
    </>
  );
}
