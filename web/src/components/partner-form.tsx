"use client";

import { useState, type FormEvent } from "react";
import { Field, SelectField } from "@/components/lead-form";

const businessTypes = ["Automobile accessories / electronics dealer", "Vehicle dealership", "IT / electronics reseller", "Individual entrepreneur", "Other"];

export function PartnerForm() {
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
      city: String(form.get("city") ?? ""),
      vehicleType: String(form.get("businessType") ?? ""),
      message: String(form.get("message") ?? ""),
      source: "partners-page",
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
        <h3 className="font-display font-semibold text-lg text-white">Application received</h3>
        <p className="mt-2 text-sm text-mist">
          Thanks for your interest — our partnerships team will reach out within 2 business days.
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
        <Field label="City / territory of interest" name="city" required placeholder="e.g. Bhopal" />
      </div>
      <Field label="Business / firm name" name="company" placeholder="Your business name" />
      <SelectField label="Current business type" name="businessType" options={businessTypes} />
      <div>
        <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-mist-dim mb-2">
          Tell us about your reach (optional)
        </label>
        <textarea
          name="message"
          rows={4}
          placeholder="e.g. Existing customer base, fleet/transport industry contacts, current product lines"
          className="w-full bg-black-card border border-line rounded-sm px-4 py-3 text-sm text-white placeholder:text-mist-dim focus-visible:border-purple-strong outline-none"
        />
      </div>

      {status === "error" ? <p className="text-sm text-alert">{errorMsg}</p> : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center justify-center gap-2 font-display font-semibold tracking-wide uppercase text-xs bg-purple text-white hover:bg-purple-strong disabled:opacity-60 px-7 py-4 transition-colors"
      >
        {status === "submitting" ? "Sending…" : "Apply to Become a Dealer"}
      </button>
    </form>
  );
}
