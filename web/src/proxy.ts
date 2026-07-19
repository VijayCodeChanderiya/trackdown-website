import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { decrypt } from "@/lib/session";

// Renamed from `middleware.ts` in Next.js 16 — see AGENTS.md. This is an
// optimistic, cookie-only check (no DB hit) that keeps unauthenticated
// visitors out of /admin/*. The real, DB-backed check lives in
// src/lib/dal.ts's verifySession() and runs on every admin page/action —
// this is just the first line of defense so a stale/invalid cookie bounces
// immediately instead of rendering a protected page first.
const SESSION_COOKIE = "td_admin_session";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  const cookie = request.cookies.get(SESSION_COOKIE)?.value;
  const session = await decrypt(cookie);

  if (pathname === "/admin/login") {
    if (session?.userId) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
    return NextResponse.next();
  }

  if (!session?.userId) {
    const loginUrl = new URL("/admin/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
