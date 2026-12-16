"use client";

import { Download } from "lucide-react";

/** Period selector + export. TODO: wire period to report API query params. */
export function ReportToolbar() {
  return (
    <>
      <select className="input w-auto" defaultValue="6m" aria-label="Report period">
        <option value="30d">Last 30 days</option>
        <option value="3m">Last 3 months</option>
        <option value="6m">Last 6 months</option>
        <option value="12m">Last 12 months</option>
      </select>
      <button className="btn-secondary" onClick={() => window.print()}>
        <Download className="h-4 w-4" /> Export PDF
      </button>
    </>
  );
}
