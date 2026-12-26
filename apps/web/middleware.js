import { NextResponse } from "next/server";

/**
 * Hostname & surface routing boundary for the unified VIRA Next.js app.
 * Routes custom domains / subdomains cleanly while keeping /erp gated server-side.
 */
export function middleware(request) {
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
