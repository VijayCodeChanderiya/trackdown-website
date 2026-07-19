import "server-only";
import { redirect } from "next/navigation";
import { decrypt, getSessionCookieValue } from "@/lib/session";
import { db } from "@/lib/db";

/**
 * The authoritative auth check — proxy.ts only does an optimistic redirect
 * based on cookie presence; this actually verifies the JWT signature and is
 * what every admin page/Server Action should call before reading or writing
 * data.
 *
 * Deliberately NOT wrapped in React's cache() — that memoizes per request in
 * theory, but in testing against this Next.js/Turbopack combination a
 * cache()-wrapped version of this function returned a stale memoized result
 * for a Server Action POST that arrived immediately after a page load,
 * causing a false "not authenticated" redirect on real, successful logins.
 * Re-reading the cookie every call is cheap enough that the dedupe isn't
 * worth that risk.
 */
export async function verifySession() {
  const cookieValue = await getSessionCookieValue();
  const session = await decrypt(cookieValue);

  if (!session?.userId) {
    redirect("/admin/login");
  }

  return { userId: session.userId, email: session.email };
}

export async function getCurrentAdmin() {
  const session = await verifySession();
  return db.adminUser.findUnique({
    where: { id: session.userId },
    select: { id: true, email: true, createdAt: true },
  });
}
