"use client";

import { useActionState } from "react";
import { LogoMark } from "@/components/logo-mark";
import { login, type LoginState } from "@/app/actions/auth";

// See the comment on the (dashboard) layout's `dynamic` export — the login
// form itself has no dynamic-data calls either, so without this its Server
// Action submission is vulnerable to the same stale-cached-response issue.
export const dynamic = "force-dynamic";

export default function AdminLoginPage() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, undefined);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-6">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center gap-2 mb-8">
          <LogoMark className="w-8 h-8 text-purple-strong" />
          <span className="font-display font-semibold text-lg tracking-wide text-white">
            TRACK<span className="text-purple-strong">DOWN</span>
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-mist-dim">Admin Portal</span>
        </div>

        <form action={action} className="border border-line rounded-sm bg-black-raised p-7 flex flex-col gap-5">
          <div>
            <label htmlFor="email" className="block font-mono text-[11px] uppercase tracking-[0.08em] text-mist-dim mb-2">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="username"
              className="w-full bg-black-card border border-line rounded-sm px-4 py-3 text-sm text-white placeholder:text-mist-dim focus-visible:border-purple-strong outline-none"
            />
          </div>
          <div>
            <label htmlFor="password" className="block font-mono text-[11px] uppercase tracking-[0.08em] text-mist-dim mb-2">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="w-full bg-black-card border border-line rounded-sm px-4 py-3 text-sm text-white placeholder:text-mist-dim focus-visible:border-purple-strong outline-none"
            />
          </div>

          {state?.error ? <p className="text-sm text-alert">{state.error}</p> : null}

          <button
            type="submit"
            disabled={pending}
            className="inline-flex items-center justify-center gap-2 font-display font-semibold tracking-wide uppercase text-xs bg-purple text-white hover:bg-purple-strong disabled:opacity-60 px-7 py-3.5 transition-colors"
          >
            {pending ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
