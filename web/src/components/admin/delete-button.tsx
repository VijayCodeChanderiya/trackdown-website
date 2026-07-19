"use client";

import { Trash2 } from "lucide-react";

export function DeleteButton({ action, confirmMessage }: { action: () => Promise<void>; confirmMessage: string }) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(confirmMessage)) e.preventDefault();
      }}
    >
      <button
        type="submit"
        aria-label="Delete"
        className="p-1.5 text-mist-dim hover:text-alert transition-colors"
      >
        <Trash2 className="w-4 h-4" strokeWidth={1.8} />
      </button>
    </form>
  );
}
