"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { LogOut } from "lucide-react";

// A client-side fetch + navigate, not a <form action={logoutServerAction}>.
// In testing, a Server Action used as a form action in this layout collided
// with the *child page's own* form action (e.g. saving a blog post) — Next
// resolved the child form's submission to this layout's logout action
// instead, silently clearing the session and redirecting to /admin/login
// rather than saving. Routing logout through a plain Route Handler removes
// the second competing Server Action from the page tree entirely.
export function SignOutButton() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function handleClick() {
    startTransition(async () => {
      await fetch("/api/admin/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={pending}
      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm text-mist hover:text-alert hover:bg-black-raised transition-colors disabled:opacity-60"
    >
      <LogOut className="w-4 h-4" strokeWidth={1.8} />
      {pending ? "Signing out…" : "Sign out"}
    </button>
  );
}
