"use client";

import { useActionState, useState } from "react";
import { AdminTextarea, AdminCheckbox, AdminSubmitButton } from "@/components/admin/fields";
import { ImageUploadField } from "@/components/admin/image-upload-field";
import { slugify } from "@/lib/slugify";
import { createNews, updateNews, type NewsFormState } from "@/app/actions/news";
import type { NewsItem } from "@/generated/prisma/client";

export function NewsForm({ item }: { item?: NewsItem }) {
  const action = item ? updateNews.bind(null, item.id) : createNews;
  const [state, formAction, pending] = useActionState<NewsFormState, FormData>(action, undefined);
  const [title, setTitle] = useState(item?.title ?? "");
  const [slug, setSlug] = useState(item?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(item));

  function handleTitleChange(value: string) {
    setTitle(value);
    if (!slugTouched) setSlug(slugify(value));
  }

  return (
    <form action={formAction} className="flex flex-col gap-5 max-w-2xl">
      <div>
        <label htmlFor="title" className="block font-mono text-[11px] uppercase tracking-[0.08em] text-mist-dim mb-2">
          Title
        </label>
        <input
          id="title"
          name="title"
          required
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="e.g. Trackdown launches AIS-140 certified fleet tracking in Bhopal"
          className="w-full bg-black-card border border-line rounded-sm px-4 py-2.5 text-sm text-white placeholder:text-mist-dim focus-visible:border-purple-strong outline-none"
        />
      </div>

      <div>
        <label htmlFor="slug" className="block font-mono text-[11px] uppercase tracking-[0.08em] text-mist-dim mb-2">
          URL Slug
        </label>
        <input
          id="slug"
          name="slug"
          required
          value={slug}
          onChange={(e) => {
            setSlug(slugify(e.target.value));
            setSlugTouched(true);
          }}
          className="w-full bg-black-card border border-line rounded-sm px-4 py-2.5 text-sm text-white placeholder:text-mist-dim focus-visible:border-purple-strong outline-none font-mono"
        />
        <p className="mt-1.5 text-xs text-mist-dim">Published at /news/{slug || "your-slug"}</p>
      </div>

      <AdminTextarea label="Summary" name="summary" required rows={2} defaultValue={item?.summary} placeholder="One or two sentences shown on the news index." />
      <ImageUploadField name="coverImage" label="Cover image (optional)" defaultValue={item?.coverImage} />
      <AdminTextarea
        label="Body (Markdown — ## for headings, blank line between paragraphs)"
        name="body"
        required
        rows={12}
        defaultValue={item?.body}
      />
      <AdminCheckbox label="Published (visible on the live site)" name="published" defaultChecked={item?.published ?? false} />

      {state?.error ? <p className="text-sm text-alert">{state.error}</p> : null}

      <div>
        <AdminSubmitButton pending={pending} label={item ? "Save changes" : "Publish news item"} />
      </div>
    </form>
  );
}
