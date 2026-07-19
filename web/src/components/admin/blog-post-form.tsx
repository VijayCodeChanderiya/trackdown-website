"use client";

import { useActionState, useState } from "react";
import { AdminTextarea, AdminCheckbox, AdminSubmitButton, AdminField } from "@/components/admin/fields";
import { ImageUploadField } from "@/components/admin/image-upload-field";
import { slugify } from "@/lib/slugify";
import { createBlogPost, updateBlogPost, type BlogFormState } from "@/app/actions/blog";
import type { BlogPost } from "@/generated/prisma/client";

export function BlogPostForm({ post }: { post?: BlogPost }) {
  // Importing the actions directly here (rather than receiving one as a
  // prop from the server-rendered page) is deliberate: a Server Action
  // reference passed as a prop across the server/client boundary and then
  // used with useActionState was observed, in testing against this Next.js
  // build, to submit with a different request encoding that never actually
  // reached the server (no server-side log line ever ran, just a silent
  // redirect to /admin/login) — importing it directly, the same way the
  // working login form does, avoids that path entirely.
  const action = post ? updateBlogPost.bind(null, post.id) : createBlogPost;
  const [state, formAction, pending] = useActionState<BlogFormState, FormData>(action, undefined);
  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(post));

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
          placeholder="e.g. AIS-140 Explained: What Every Fleet Owner Needs to Know"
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
          placeholder="ais-140-explained"
          className="w-full bg-black-card border border-line rounded-sm px-4 py-2.5 text-sm text-white placeholder:text-mist-dim focus-visible:border-purple-strong outline-none font-mono"
        />
        <p className="mt-1.5 text-xs text-mist-dim">Published at /blog/{slug || "your-slug"}</p>
      </div>

      <AdminTextarea
        label="Description"
        name="description"
        required
        rows={2}
        defaultValue={post?.description}
        placeholder="One or two sentences shown on the blog index and in search results."
      />
      <div className="grid grid-cols-2 gap-5">
        <AdminField label="Tag" name="tag" required defaultValue={post?.tag} placeholder="e.g. Compliance" />
        <AdminField label="Read time" name="readTime" required defaultValue={post?.readTime} placeholder="e.g. 5 min read" />
      </div>
      <ImageUploadField name="coverImage" label="Cover image (optional)" defaultValue={post?.coverImage} />
      <AdminTextarea
        label="Body (Markdown — ## for headings, blank line between paragraphs)"
        name="body"
        required
        rows={16}
        defaultValue={post?.body}
        placeholder={"## Heading\n\nParagraph text here.\n\nAnother paragraph."}
      />
      <AdminCheckbox label="Published (visible on the live site)" name="published" defaultChecked={post?.published ?? false} />

      {state?.error ? <p className="text-sm text-alert">{state.error}</p> : null}

      <div>
        <AdminSubmitButton pending={pending} label={post ? "Save changes" : "Create post"} />
      </div>
    </form>
  );
}
