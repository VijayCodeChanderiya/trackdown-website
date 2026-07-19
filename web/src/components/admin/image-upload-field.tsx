"use client";

import { useState, useTransition } from "react";
import { uploadImage } from "@/app/actions/upload";

export function ImageUploadField({
  name,
  label,
  defaultValue,
}: {
  name: string;
  label: string;
  defaultValue?: string | null;
}) {
  const [url, setUrl] = useState(defaultValue ?? "");
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    const formData = new FormData();
    formData.append("file", file);
    startTransition(async () => {
      const res = await uploadImage(formData);
      if (res.error) setError(res.error);
      else if (res.url) setUrl(res.url);
    });
  }

  return (
    <div>
      <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-mist-dim mb-2">{label}</label>
      <input type="hidden" name={name} value={url} />
      <div className="flex items-start gap-4">
        {url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={url} alt="" className="w-20 h-20 object-cover rounded-sm border border-line" />
        ) : (
          <div className="w-20 h-20 rounded-sm border border-dashed border-line flex items-center justify-center text-mist-dim text-[10px] font-mono text-center px-1">
            No image
          </div>
        )}
        <div>
          <input
            type="file"
            accept="image/*"
            onChange={handleFile}
            disabled={pending}
            className="text-xs text-mist file:mr-3 file:py-1.5 file:px-3 file:rounded-sm file:border-0 file:bg-purple file:text-white file:text-xs file:uppercase file:tracking-wide file:cursor-pointer"
          />
          {pending ? <p className="mt-2 text-xs text-mist-dim">Uploading…</p> : null}
          {error ? <p className="mt-2 text-xs text-alert">{error}</p> : null}
          {url ? (
            <button
              type="button"
              onClick={() => setUrl("")}
              className="mt-2 text-xs text-mist-dim hover:text-alert underline underline-offset-2"
            >
              Remove image
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
