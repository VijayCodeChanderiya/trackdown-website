"use client";

import { useActionState, useState } from "react";
import { AdminTextarea, AdminCheckbox, AdminSubmitButton, AdminField, AdminSelect } from "@/components/admin/fields";
import { MultiImageUploadField } from "@/components/admin/multi-image-upload-field";
import { slugify } from "@/lib/slugify";
import { specsToText, parseSpecsJson } from "@/lib/specs";
import { faqsToText, parseFaqsJson } from "@/lib/faqs";
import { parseImagesJson } from "@/lib/images";
import { createProduct, updateProduct, type ProductFormState } from "@/app/actions/products";
import type { Product } from "@/generated/prisma/client";

const categoryOptions = [
  { value: "TRACKER", label: "GPS Tracker" },
  { value: "DASHCAM", label: "Dash Cam" },
  { value: "SOFTWARE", label: "Software Plan" },
];

export function ProductForm({ product }: { product?: Product }) {
  // Actions imported directly, not passed as a prop — see the note in
  // blog-post-form.tsx for why that distinction matters in this codebase.
  const action = product ? updateProduct.bind(null, product.id) : createProduct;
  const [state, formAction, pending] = useActionState<ProductFormState, FormData>(action, undefined);
  const [name, setName] = useState(product?.name ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(product));

  function handleNameChange(value: string) {
    setName(value);
    if (!slugTouched) setSlug(slugify(value));
  }

  return (
    <form action={formAction} className="flex flex-col gap-5 max-w-2xl">
      <div>
        <label htmlFor="name" className="block font-mono text-[11px] uppercase tracking-[0.08em] text-mist-dim mb-2">
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          value={name}
          onChange={(e) => handleNameChange(e.target.value)}
          placeholder="e.g. AIS-140 VLTD"
          className="w-full bg-black-card border border-line rounded-sm px-4 py-2.5 text-sm text-white placeholder:text-mist-dim focus-visible:border-purple-strong outline-none"
        />
      </div>

      <div>
        <label htmlFor="slug" className="block font-mono text-[11px] uppercase tracking-[0.08em] text-mist-dim mb-2">
          Slug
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
          className="w-full bg-black-card border border-line rounded-sm px-4 py-2.5 text-sm text-white focus-visible:border-purple-strong outline-none font-mono"
        />
      </div>

      <AdminSelect label="Category" name="category" defaultValue={product?.category ?? "TRACKER"} options={categoryOptions} />
      <AdminField label="Tagline" name="tagline" required defaultValue={product?.tagline} placeholder="e.g. Commercial & mandated vehicles" />
      <AdminTextarea label="Description" name="description" required rows={3} defaultValue={product?.description} />
      <AdminField label="Price label" name="priceLabel" required defaultValue={product?.priceLabel ?? "Request pricing"} />
      <MultiImageUploadField
        name="images"
        label="Product photos (optional, multiple)"
        defaultValue={product ? parseImagesJson(product.images) : []}
      />
      <AdminTextarea
        label="Specs (one per line — Label: Value)"
        name="specsText"
        rows={5}
        defaultValue={product ? specsToText(parseSpecsJson(product.specs)) : ""}
        placeholder={"AIS-140 certified: Yes\nInstall type: Wired, professional"}
      />
      <AdminTextarea
        label="FAQs (Q: / A: pairs, one blank line between each)"
        name="faqsText"
        rows={6}
        defaultValue={product ? faqsToText(parseFaqsJson(product.faqs)) : ""}
        placeholder={"Q: Does this work without a SIM card?\nA: No, it needs an active data SIM for live tracking.\n\nQ: How long does installation take?\nA: Most installs take 30–45 minutes."}
      />
      <div className="grid grid-cols-2 gap-5 items-end">
        <AdminField label="Sort order" name="sortOrder" type="number" defaultValue={product?.sortOrder ?? 0} />
        <AdminCheckbox label="Published (visible on the live site)" name="published" defaultChecked={product?.published ?? true} />
      </div>

      {state?.error ? <p className="text-sm text-alert">{state.error}</p> : null}

      <div>
        <AdminSubmitButton pending={pending} label={product ? "Save changes" : "Create product"} />
      </div>
    </form>
  );
}
