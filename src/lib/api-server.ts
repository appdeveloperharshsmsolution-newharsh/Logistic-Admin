// Server Component client for the FleetFlow backend. Forwards the signed-in user's session cookie.
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import type { Page } from "./api";

const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:4000";
export const SESSION_COOKIE = "fleetflow_session";

export async function serverApi<T = unknown>(path: string): Promise<T> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) redirect("/login");
  const res = await fetch(`${BACKEND_URL}/api${path}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (res.status === 401) redirect("/login");
  if (res.status === 404) notFound();
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error ?? `Request to ${path} failed (${res.status})`);
  return json as T;
}

/** For secondary lists on a page: an empty list if the user may not see them, instead of failing the whole page. */
export const serverList = <T>(path: string): Promise<Page<T>> =>
  serverApi<Page<T>>(path).catch((e) => {
    if (e?.digest) throw e; // redirect() / notFound() must still propagate
    return { data: [], total: 0, page: 1, limit: 0 };
  });
