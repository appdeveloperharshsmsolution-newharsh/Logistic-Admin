"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Form shell: handles submit, shows a toast, then navigates.
 * `onSubmit` saves the data; if it throws, its message is shown and the form stays open.
 * It may return a path to go to instead of `redirectTo` (e.g. the page of a record just created).
 * Forms without `onSubmit` still use a simulated delay until they are connected to the API.
 */
export function FormShell({
  children,
  submitLabel = "Save",
  cancelHref,
  successMessage = "Saved successfully",
  redirectTo,
  onSubmit,
}: {
  children: ReactNode;
  submitLabel?: string;
  cancelHref?: string;
  successMessage?: string;
  redirectTo?: string;
  onSubmit?: (data: Record<string, FormDataEntryValue>) => void | string | Promise<void | string>;
}) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const handle = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    let next: void | string;
    try {
      next = await (onSubmit ? onSubmit(data) : new Promise<void>((r) => setTimeout(r, 500)));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save. Try again.");
      setSaving(false);
      return;
    }
    setSaving(false);
    setDone(true);
    setTimeout(() => {
      setDone(false);
      const target = next || redirectTo;
      if (target) {
        router.push(target);
        router.refresh(); // pages that read from the API show the saved data
      }
    }, 900);
  };

  return (
    <form onSubmit={handle} className="space-y-6">
      {children}
      {error && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      <div className="flex items-center justify-end gap-2">
        {cancelHref && (
          <button type="button" className="btn-secondary" onClick={() => router.push(cancelHref)}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn-primary" disabled={saving}>
          {saving ? "Saving…" : submitLabel}
        </button>
      </div>
      {done && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-3 text-sm text-white shadow-lg">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" /> {successMessage}
        </div>
      )}
    </form>
  );
}

export function FormSection({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <section className="card">
      <header className="border-b border-slate-100 px-5 py-3.5">
        <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
        {description && <p className="mt-0.5 text-xs text-slate-500">{description}</p>}
      </header>
      <div className="grid gap-5 p-5 sm:grid-cols-2">{children}</div>
    </section>
  );
}

type FieldProps = {
  label: string;
  name: string;
  required?: boolean;
  hint?: string;
  full?: boolean;
  className?: string;
};

function Wrap({ label, name, required, hint, full, className, children }: FieldProps & { children: ReactNode }) {
  return (
    <div className={cn(full && "sm:col-span-2", className)}>
      <label htmlFor={name} className="label">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

export function Input({
  type = "text",
  defaultValue,
  placeholder,
  min,
  step,
  ...p
}: FieldProps & { type?: string; defaultValue?: string | number; placeholder?: string; min?: number; step?: number | string }) {
  return (
    <Wrap {...p}>
      <input
        id={p.name}
        name={p.name}
        type={type}
        required={p.required}
        defaultValue={defaultValue}
        placeholder={placeholder}
        min={min}
        step={step}
        className="input"
      />
    </Wrap>
  );
}

export function Select({
  options,
  defaultValue,
  placeholder = "Select…",
  ...p
}: FieldProps & { options: (string | { value: string; label: string })[]; defaultValue?: string; placeholder?: string }) {
  return (
    <Wrap {...p}>
      <select id={p.name} name={p.name} required={p.required} defaultValue={defaultValue ?? ""} className="input">
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => {
          const opt = typeof o === "string" ? { value: o, label: o } : o;
          return (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          );
        })}
      </select>
    </Wrap>
  );
}

export function Textarea({ defaultValue, rows = 3, placeholder, ...p }: FieldProps & { defaultValue?: string; rows?: number; placeholder?: string }) {
  return (
    <Wrap {...p} full={p.full ?? true}>
      <textarea id={p.name} name={p.name} rows={rows} required={p.required} defaultValue={defaultValue} placeholder={placeholder} className="input" />
    </Wrap>
  );
}

export function Toggle({ label, name, defaultChecked, description }: { label: string; name: string; defaultChecked?: boolean; description?: string }) {
  const [on, setOn] = useState(!!defaultChecked);
  return (
    <label className="flex cursor-pointer items-start justify-between gap-4 sm:col-span-2">
      <span>
        <span className="block text-sm font-medium text-slate-700">{label}</span>
        {description && <span className="block text-xs text-slate-500">{description}</span>}
      </span>
      <input type="hidden" name={name} value={on ? "on" : "off"} />
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => setOn(!on)}
        className={cn("relative h-6 w-11 shrink-0 rounded-full transition-colors", on ? "bg-brand-600" : "bg-slate-300")}
      >
        <span className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all", on ? "left-[22px]" : "left-0.5")} />
      </button>
    </label>
  );
}
