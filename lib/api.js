// Server-side client for the Express API. The CRM never calls the API from the
// browser: the admin's JWT lives in an httpOnly cookie on the CRM's own domain
// and is sent as a Bearer token from Server Components / Server Actions.
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const API_URL = process.env.API_URL || "http://localhost:5050";
export const TOKEN_COOKIE = "nq_crm_token";

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export async function api(path, { method = "GET", body, raw } = {}) {
  const token = (await cookies()).get(TOKEN_COOKIE)?.value;
  const res = await fetch(`${API_URL}/api${path}`, {
    method,
    cache: "no-store",
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(body && !raw ? { "Content-Type": "application/json" } : {}),
    },
    body: raw ? body : body ? JSON.stringify(body) : undefined,
  });

  // Expired / revoked session, or the account lost admin rights.
  if (res.status === 401 || res.status === 403) redirect("/login?expired=1");
  if (res.status === 204) return null;

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(res.status, data.error || `API error ${res.status}`);
  return data;
}

export async function getAdmin() {
  const { user } = await api("/auth/me");
  if (!user || user.role !== "admin") redirect("/login");
  return user;
}

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
