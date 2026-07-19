import { NextResponse } from "next/server";
import { sendLeadNotification } from "@/lib/mailer";
import type { LeadPayload } from "@/lib/leads";

export type { LeadPayload };

export async function POST(request: Request) {
  let body: Partial<LeadPayload>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  if (!body.name || !body.phone) {
    return NextResponse.json(
      { ok: false, error: "Name and phone number are required." },
      { status: 400 }
    );
  }

  const lead: LeadPayload = {
    name: body.name,
    phone: body.phone,
    email: body.email ?? "",
    company: body.company ?? "",
    fleetSize: body.fleetSize ?? "",
    vehicleType: body.vehicleType ?? "",
    city: body.city ?? "",
    message: body.message ?? "",
    source: body.source ?? "unknown",
  };

  console.log("[lead-intake]", JSON.stringify(lead));

  // Email delivery is best-effort: a lead is still captured in the server
  // log above even if SMTP is unconfigured or briefly unreachable, so we
  // don't fail the visitor's submission over a notification hiccup. Watch
  // the server logs (or wire in alerting) to catch persistent failures —
  // see docs/hostinger-deployment.md for SMTP setup.
  try {
    await sendLeadNotification(lead);
  } catch (err) {
    console.error("[lead-intake] failed to send email notification:", err);
  }

  return NextResponse.json({ ok: true });
}
