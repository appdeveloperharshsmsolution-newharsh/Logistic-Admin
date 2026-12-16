"use client";

import { useMemo, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Download, Search } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Column<T> {
  key: string;
  header: string;
  render?: (row: T) => ReactNode;
  className?: string;
  /** value used for CSV export / default render */
  value?: (row: T) => string | number;
}

export interface Filter<T> {
  label: string;
  options: string[];
  match: (row: T, value: string) => boolean;
}

interface Props<T> {
  rows: T[];
  columns: Column<T>[];
  searchPlaceholder?: string;
  searchText?: (row: T) => string;
  filters?: Filter<T>[];
  rowHref?: (row: T) => string;
  pageSize?: number;
  exportName?: string;
  toolbar?: ReactNode;
}

export function DataTable<T extends { id: string }>({
  rows,
  columns,
  searchPlaceholder = "Search…",
  searchText,
  filters = [],
  rowHref,
  pageSize = 10,
  exportName,
  toolbar,
}: Props<T>) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [filterValues, setFilterValues] = useState<string[]>(filters.map(() => ""));
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      if (q && searchText && !searchText(r).toLowerCase().includes(q)) return false;
      return filters.every((f, i) => !filterValues[i] || f.match(r, filterValues[i]));
    });
  }, [rows, query, filterValues, filters, searchText]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * pageSize, current * pageSize);

  const cell = (row: T, c: Column<T>): ReactNode =>
    c.render ? c.render(row) : c.value ? c.value(row) : String((row as Record<string, unknown>)[c.key] ?? "—");

  const exportCsv = () => {
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const header = columns.map((c) => esc(c.header)).join(",");
    const body = filtered
      .map((r) => columns.map((c) => esc(c.value ? c.value(r) : (r as Record<string, unknown>)[c.key])).join(","))
      .join("\n");
    const blob = new Blob([header + "\n" + body], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${exportName ?? "export"}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 p-4">
        {searchText && (
          <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              className="input pl-9"
              placeholder={searchPlaceholder}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
            />
          </div>
        )}
        {filters.map((f, i) => (
          <select
            key={f.label}
            className="input w-auto"
            value={filterValues[i]}
            onChange={(e) => {
              const next = [...filterValues];
              next[i] = e.target.value;
              setFilterValues(next);
              setPage(1);
            }}
          >
            <option value="">All {f.label}</option>
            {f.options.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        ))}
        <div className="ml-auto flex items-center gap-2">
          {toolbar}
          {exportName && (
            <button className="btn-secondary" onClick={exportCsv} type="button">
              <Download className="h-4 w-4" /> Export
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-100">
          <thead className="bg-slate-50">
            <tr>
              {columns.map((c) => (
                <th key={c.key} className={cn("th", c.className)}>
                  {c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {visible.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-12 text-center text-sm text-slate-500">
                  No records found.
                </td>
              </tr>
            ) : (
              visible.map((row) => (
                <tr
                  key={row.id}
                  className={cn(rowHref && "cursor-pointer hover:bg-slate-50")}
                  onClick={(e) => {
                    if (!rowHref) return;
                    if ((e.target as HTMLElement).closest("a,button,input,select")) return;
                    router.push(rowHref(row));
                  }}
                >
                  {columns.map((c) => (
                    <td key={c.key} className={cn("td", c.className)}>
                      {cell(row, c)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-sm text-slate-500">
        <span>
          {filtered.length === 0
            ? "0 results"
            : `Showing ${(current - 1) * pageSize + 1}–${Math.min(current * pageSize, filtered.length)} of ${filtered.length}`}
        </span>
        <div className="flex items-center gap-1">
          <button className="btn-ghost" disabled={current <= 1} onClick={() => setPage(current - 1)} type="button" aria-label="Previous page">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="px-2">
            {current} / {pages}
          </span>
          <button className="btn-ghost" disabled={current >= pages} onClick={() => setPage(current + 1)} type="button" aria-label="Next page">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
