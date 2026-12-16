import { Truck } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-sidebar p-12 text-white lg:flex">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600">
            <Truck className="h-5 w-5" />
          </span>
          <span className="text-xl font-semibold">FleetFlow</span>
        </div>
        <div className="relative z-10 max-w-md">
          <h2 className="text-3xl font-semibold leading-tight">Run your entire fleet from one control room.</h2>
          <p className="mt-4 text-slate-400">
            Vehicles, drivers, trips, dispatch, fuel, maintenance and billing — tracked in real time.
          </p>
        </div>
        <p className="text-xs text-slate-500">© 2026 FleetFlow Logistics</p>
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-600/20 blur-3xl" />
        <div className="absolute -bottom-32 left-10 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>
      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}
