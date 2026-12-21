"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { api, errorMessage } from "@/lib/api";

// Demo deployments set NEXT_PUBLIC_DEMO_PASSWORD (the backend's SEED_PASSWORD) to list the seeded users here.
const DEMO_PASSWORD = process.env.NEXT_PUBLIC_DEMO_PASSWORD ?? "";
const DEMO_USERS = [
  { role: "Super Admin", name: "Anita Desai", email: "anita@fleetflow.in" },
  { role: "Fleet Manager", name: "Rohit Verma", email: "rohit@fleetflow.in" },
  { role: "Dispatcher", name: "Priya Nair", email: "priya@fleetflow.in" },
  { role: "Accountant", name: "Sanjay Gupta", email: "sanjay@fleetflow.in" },
  { role: "Viewer", name: "Neha Kulkarni", email: "neha@fleetflow.in" },
];

export default function LoginPage() {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [email, setEmail] = useState(DEMO_PASSWORD ? DEMO_USERS[0].email : "");
  const [password, setPassword] = useState(DEMO_PASSWORD);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (!fd.get("email") || !fd.get("password")) {
      setError("Enter your email and password.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await api("/auth/login", { body: { email: fd.get("email"), password: fd.get("password"), remember: fd.get("remember") === "on" } });
      // Only follow local paths, so a crafted ?next= link cannot send people to another site.
      const next = new URLSearchParams(window.location.search).get("next");
      router.replace(next?.startsWith("/") && !next.startsWith("//") ? next : "/dashboard");
      router.refresh();
    } catch (err) {
      setError(errorMessage(err));
      setLoading(false);
    }
  };

  return (
    <>
      <h1 className="text-2xl font-semibold text-slate-900">Welcome back</h1>
      <p className="mt-1 text-sm text-slate-500">Sign in to the FleetFlow admin panel.</p>
      <form onSubmit={submit} className="mt-8 space-y-5">
        <div>
          <label htmlFor="email" className="label">Email</label>
          <input id="email" name="email" type="email" className="input" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="label">Password</label>
            <Link href="/forgot-password" className="mb-1.5 text-xs font-medium text-brand-600 hover:underline">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <input id="password" name="password" type={show ? "text" : "password"} className="input pr-10" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" aria-label="Toggle password visibility">
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-600">
          <input type="checkbox" name="remember" className="rounded border-slate-300" /> Keep me signed in
        </label>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
      {DEMO_PASSWORD && (
        <div className="mt-8">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Demo accounts</p>
          <p className="mt-1 text-xs text-slate-500">
            Pick a role to fill in its login. Password for all: <span className="font-mono text-slate-700">{DEMO_PASSWORD}</span>
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {DEMO_USERS.map((u) => (
              <button
                key={u.email}
                type="button"
                onClick={() => {
                  setEmail(u.email);
                  setPassword(DEMO_PASSWORD);
                  setError("");
                }}
                className={`rounded-lg border px-3 py-2 text-left transition ${
                  email === u.email ? "border-brand-600 bg-brand-50" : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <span className="block text-sm font-medium text-slate-900">{u.role}</span>
                <span className="block truncate text-xs text-slate-500">{u.email}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
