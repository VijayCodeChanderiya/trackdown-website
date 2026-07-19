import nodemailer from "nodemailer";
import type { LeadPayload } from "@/lib/leads";

// Reads SMTP config from env at call time (not module load time) so a
// missing/changed config is picked up without a restart-order dependency,
// and so this file can be imported safely even when nothing is configured.
function getSmtpConfig() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, LEAD_NOTIFY_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !LEAD_NOTIFY_EMAIL) return null;

  return {
    host: SMTP_HOST,
    port: Number(SMTP_PORT ?? 465),
    secure: process.env.SMTP_SECURE !== "false", // default true (port 465)
    user: SMTP_USER,
    pass: SMTP_PASS,
    from: process.env.LEAD_FROM_EMAIL || SMTP_USER,
    to: LEAD_NOTIFY_EMAIL.split(",").map((s) => s.trim()).filter(Boolean),
  };
}

const FIELD_LABELS: Record<keyof Omit<LeadPayload, "source">, string> = {
  name: "Name",
  phone: "Phone",
  email: "Email",
  company: "Company",
  fleetSize: "Fleet size",
  vehicleType: "Vehicle type",
  city: "City",
  message: "Message",
};

function renderLeadHtml(lead: LeadPayload) {
  const rows = (Object.keys(FIELD_LABELS) as (keyof typeof FIELD_LABELS)[])
    .filter((key) => lead[key])
    .map(
      (key) =>
        `<tr><td style="padding:4px 12px 4px 0;color:#7c7195;font-family:monospace;font-size:12px;text-transform:uppercase;white-space:nowrap;vertical-align:top;">${FIELD_LABELS[key]}</td><td style="padding:4px 0;">${escapeHtml(lead[key] ?? "")}</td></tr>`
    )
    .join("");

  return `<div style="font-family:sans-serif;color:#0f0a1a;">
    <p style="font-family:monospace;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:#8b3ffb;">New lead — ${escapeHtml(lead.source)}</p>
    <table cellspacing="0" cellpadding="0">${rows}</table>
  </div>`;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Sends a lead-notification email. Returns false (and logs why) instead of
 * throwing when SMTP isn't configured, so callers can treat "not sent" as a
 * normal, expected state during local development.
 */
export async function sendLeadNotification(lead: LeadPayload): Promise<boolean> {
  const config = getSmtpConfig();
  if (!config) {
    console.warn(
      "[lead-intake] SMTP not configured — skipping email notification. " +
        "Set SMTP_HOST, SMTP_USER, SMTP_PASS and LEAD_NOTIFY_EMAIL to enable it."
    );
    return false;
  }

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: { user: config.user, pass: config.pass },
  });

  const subjectBits = [lead.name, lead.fleetSize, lead.vehicleType].filter(Boolean);
  await transporter.sendMail({
    from: `"Trackdown Website" <${config.from}>`,
    to: config.to,
    replyTo: lead.email || undefined,
    subject: `New lead: ${subjectBits.join(" · ") || lead.name}`,
    html: renderLeadHtml(lead),
  });

  return true;
}
