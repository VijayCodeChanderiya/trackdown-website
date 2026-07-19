import { NextResponse } from "next/server";
import { deleteSession } from "@/lib/session";

// A Route Handler rather than a Server Action deliberately — see the
// comment on SignOutButton for why (a Server Action here collided with
// other in-scope form actions on the same page in testing).
export async function POST() {
  await deleteSession();
  return NextResponse.json({ ok: true });
}
