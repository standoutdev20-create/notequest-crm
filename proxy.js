import { NextResponse } from "next/server";

// Optimistic check: no CRM session cookie -> login page. The API verifies the
// token and admin role on every request.
export function proxy(request) {
  if (!request.cookies.has("nq_crm_token")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!login|_next|uploads|favicon.ico).*)"],
};
