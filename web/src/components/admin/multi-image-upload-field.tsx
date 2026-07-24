"use client";

import { useState, useTransition } from "react";
import { X } from "lucide-react";
import { uploadImage } from "@/app/actions/upload";

export function MultiImageUploadField({
  name,
  label,
  defaultValue,
}: {
  name: string;
  label: string;
  defaultValue: string[];
}) {
  const [urls, setUrls] = useState<string[]>(defaultValue);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function handleFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setError("");
    startTransition(async () => {
      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);
        const res = await uploadImage(formData);
        if (res.error) setError(res.error);
        else if (res.url) setUrls((prev) => [...prev, res.url!]);
      }
    });
    e.target.value = "";
  }

  function removeAt(index: number) {
    setUrls((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <div>
      <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-mist-dim mb-2">{label}</label>
      <input type="hidden" name={name} value={JSON.stringify(urls)} />
      <div className="flex flex-wrap gap-3">
        {urls.map((url, i) => (
          <div key={url + i} className="relative w-20 h-20 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url} alt="" className="w-20 h-20 object-cover rounded-sm border border-line" />
            <button
              type="button"
              onClick={() => removeAt(i)}
              aria-label="Remove image"
              className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-black border border-line flex items-center justify-center text-mist-dim hover:text-alert"
            >
              <X className="w-3 h-3" strokeWidth={2} />
            </button>
          </div>
        ))}
        <label className="w-20 h-20 shrink-0 rounded-sm border border-dashed border-line flex items-center justify-center text-mist-dim text-[10px] font-mono text-center px-1 cursor-pointer hover:border-purple-strong">
          {pending ? "…" : "+ Add"}
          <input type="file" accept="image/*" multiple onChange={handleFiles} disabled={pending} className="hidden" />
        </label>
      </div>
      {error ? <p className="mt-2 text-xs text-alert">{error}</p> : null}
    </div>
  );
}
