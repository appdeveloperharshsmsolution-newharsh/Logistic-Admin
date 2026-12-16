"use client";

import { useState } from "react";
import { CheckCircle2, Play } from "lucide-react";

/** Status transition buttons. TODO: PATCH /maintenance/:id when the API exists. */
export function MaintenanceActions({ status }: { status: string }) {
  const [current, setCurrent] = useState(status);
  if (current === "Completed") return <span className="text-sm text-emerald-600">Service completed</span>;
  return current === "In Progress" ? (
    <button className="btn-primary" onClick={() => setCurrent("Completed")}><CheckCircle2 className="h-4 w-4" /> Mark Completed</button>
  ) : (
    <button className="btn-primary" onClick={() => setCurrent("In Progress")}><Play className="h-4 w-4" /> Start Service</button>
  );
}
