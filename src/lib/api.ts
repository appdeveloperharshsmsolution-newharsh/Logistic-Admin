// Browser-side client for the FleetFlow backend. Requests go to /api/..., which next.config.ts forwards to the backend.

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public fields?: Record<string, string>,
    public code?: string,
  ) {
    super(message);
  }
}

/** List endpoints answer with this shape. */
export interface Page<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

const AUTH_PAGES = ["/login", "/forgot-password", "/reset-password"];

export async function api<T = unknown>(path: string, init: { method?: string; body?: unknown } = {}): Promise<T> {
  const isForm = init.body instanceof FormData;
  const res = await fetch(`/api${path}`, {
    method: init.method ?? (init.body ? "POST" : "GET"),
    headers: init.body && !isForm ? { "Content-Type": "application/json" } : undefined,
    body: init.body ? (isForm ? (init.body as FormData) : JSON.stringify(init.body)) : undefined,
    credentials: "same-origin",
  });
  if (res.status === 204) return undefined as T;
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    // Session expired or revoked: send the user to sign in, then back here.
    if (res.status === 401 && !AUTH_PAGES.includes(window.location.pathname) && !path.startsWith("/auth/login")) {
      window.location.href = `/login?next=${encodeURIComponent(window.location.pathname)}`;
    }
    throw new ApiError(res.status, json.error ?? `Request failed (${res.status})`, json.fields, json.code);
  }
  return json as T;
}

export const errorMessage = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong");
