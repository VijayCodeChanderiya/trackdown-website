"use client";

import { useState, type FormEvent } from "react";

const fleetSizes = ["Just 1 vehicle", "2–10 vehicles", "11–50 vehicles", "51–200 vehicles", "200+ vehicles"];
const vehicleTypes = ["Car", "Bike / two-wheeler", "Truck / goods carrier", "Bus", "Taxi / cab", "Mixed fleet"];

export function LeadForm({ source = "contact-page" }: { source?: string }) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const payload = {
      name: String(form.get("name") ?? ""),
      phone: String(form.get("phone") ?? ""),
      email: String(form.get("email") ?? ""),
      company: String(form.get("company") ?? ""),
      fleetSize: String(form.get("fleetSize") ?? ""),
      vehicleType: String(form.get("vehicleType") ?? ""),
      city: String(form.get("city") ?? ""),
      message: String(form.get("message") ?? ""),
      source,
    };

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }
      setStatus("success");
      formEl.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-signal/40 bg-signal/5 rounded-sm p-8 text-center">
        <h3 className="font-display font-semibold text-lg text-white">Request received</h3>
        <p className="mt-2 text-sm text-mist">
          Thanks — we&apos;ll reach out within 2 business hours. For anything urgent, WhatsApp or call us directly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Full name" name="name" required placeholder="Your name" />
        <Field label="Phone number" name="phone" required type="tel" placeholder="+91 90000 00000" />
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Email (optional)" name="email" type="email" placeholder="you@company.com" />
        <Field label="City" name="city" placeholder="e.g. Indore" />
      </div>
      <Field label="Company (optional)" name="company" placeholder="Company or fleet name" />
      <div className="grid sm:grid-cols-2 gap-5">
        <SelectField label="Fleet size" name="fleetSize" options={fleetSizes} />
        <SelectField label="Vehicle type" name="vehicleType" options={vehicleTypes} />
      </div>
      <div>
        <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-mist-dim mb-2">
          What are you looking for? (optional)
        </label>
        <textarea
          name="message"
          rows={4}
          placeholder="e.g. AIS-140 trackers for 12 buses, need a quote this week"
          className="w-full bg-black-card border border-line rounded-sm px-4 py-3 text-sm text-white placeholder:text-mist-dim focus-visible:border-purple-strong outline-none"
        />
      </div>

      {status === "error" ? <p className="text-sm text-alert">{errorMsg}</p> : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center justify-center gap-2 font-display font-semibold tracking-wide uppercase text-xs bg-purple text-white hover:bg-purple-strong disabled:opacity-60 px-7 py-4 rounded-none transition-colors"
      >
        {status === "submitting" ? "Sending…" : "Get a Free Fleet Demo"}
      </button>
      <p className="text-xs text-mist-dim">
        By submitting, you agree to be contacted about your enquiry. See our{" "}
        <a href="/privacy" className="underline underline-offset-2 hover:text-white">Privacy Policy</a>.
      </p>
    </form>
  );
}

export function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="block font-mono text-[11px] uppercase tracking-[0.08em] text-mist-dim mb-2">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full bg-black-card border border-line rounded-sm px-4 py-3 text-sm text-white placeholder:text-mist-dim focus-visible:border-purple-strong outline-none"
      />
    </div>
  );
}

export function SelectField({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <div>
      <label htmlFor={name} className="block font-mono text-[11px] uppercase tracking-[0.08em] text-mist-dim mb-2">
        {label}
      </label>
      <select
        id={name}
        name={name}
        defaultValue=""
        className="w-full bg-black-card border border-line rounded-sm px-4 py-3 text-sm text-white focus-visible:border-purple-strong outline-none"
      >
        <option value="" disabled>
          Select…
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
