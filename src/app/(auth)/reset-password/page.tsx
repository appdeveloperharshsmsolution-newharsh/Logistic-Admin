"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

const rules = [
  { label: "At least 8 characters", test: (p: string) => p.length >= 8 },
  { label: "One uppercase letter", test: (p: string) => /[A-Z]/.test(p) },
  { label: "One number", test: (p: string) => /\d/.test(p) },
  { label: "One special character", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
];

export default function ResetPasswordPage() {
  const router = useRouter();
  const [pwd, setPwd] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rules.every((r) => r.test(pwd))) return setError("Password does not meet all requirements.");
    if (pwd !== confirm) return setError("Passwords do not match.");
    setError("");
    // TODO: call reset API with token from ?token=
    setDone(true);
    setTimeout(() => router.push("/login"), 1500);
  };

  if (done) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-semibold text-slate-900">Password updated</h1>
        <p className="mt-2 text-sm text-slate-500">Redirecting you to sign in…</p>
      </div>
    );
  }

  return (
    <>
      <h1 className="text-2xl font-semibold text-slate-900">Set a new password</h1>
      <p className="mt-1 text-sm text-slate-500">Choose a strong password you haven&apos;t used before.</p>
      <form onSubmit={submit} className="mt-8 space-y-5">
        <div>
          <label htmlFor="password" className="label">New password</label>
          <input id="password" type="password" className="input" value={pwd} onChange={(e) => setPwd(e.target.value)} />
        </div>
        <ul className="space-y-1.5">
          {rules.map((r) => {
            const ok = r.test(pwd);
            return (
              <li key={r.label} className={cn("flex items-center gap-2 text-xs", ok ? "text-emerald-600" : "text-slate-500")}>
                {ok ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />} {r.label}
              </li>
            );
          })}
        </ul>
        <div>
          <label htmlFor="confirm" className="label">Confirm password</label>
          <input id="confirm" type="password" className="input" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button type="submit" className="btn-primary w-full">Update password</button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-600">
        Remembered it? <Link href="/login" className="font-medium text-brand-600 hover:underline">Sign in</Link>
      </p>
    </>
  );
}
