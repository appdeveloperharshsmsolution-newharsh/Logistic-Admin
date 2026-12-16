"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, MailCheck } from "lucide-react";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "");
    setLoading(true);
    // TODO: call password-reset API
    setTimeout(() => {
      setLoading(false);
      setSent(email);
    }, 600);
  };

  if (sent) {
    return (
      <div className="text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <MailCheck className="h-6 w-6" />
        </span>
        <h1 className="mt-4 text-2xl font-semibold text-slate-900">Check your email</h1>
        <p className="mt-2 text-sm text-slate-500">
          We sent a password reset link to <span className="font-medium text-slate-800">{sent}</span>.
        </p>
        <Link href="/reset-password?token=demo" className="btn-primary mt-6 w-full">Open reset link (demo)</Link>
        <Link href="/login" className="mt-4 inline-flex items-center gap-1 text-sm text-slate-600 hover:text-brand-600">
          <ArrowLeft className="h-4 w-4" /> Back to sign in
        </Link>
      </div>
    );
  }

  return (
    <>
      <h1 className="text-2xl font-semibold text-slate-900">Forgot password?</h1>
      <p className="mt-1 text-sm text-slate-500">Enter your account email and we&apos;ll send you a reset link.</p>
      <form onSubmit={submit} className="mt-8 space-y-5">
        <div>
          <label htmlFor="email" className="label">Email</label>
          <input id="email" name="email" type="email" required className="input" placeholder="you@company.com" />
        </div>
        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? "Sending…" : "Send reset link"}
        </button>
      </form>
      <Link href="/login" className="mt-6 inline-flex items-center gap-1 text-sm text-slate-600 hover:text-brand-600">
        <ArrowLeft className="h-4 w-4" /> Back to sign in
      </Link>
    </>
  );
}
