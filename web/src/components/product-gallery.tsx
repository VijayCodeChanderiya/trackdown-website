"use client";

import { useState, type ReactNode } from "react";

export function ProductGallery({
  images,
  alt,
  fallback,
}: {
  images: string[];
  alt: string;
  fallback: ReactNode;
}) {
  const [active, setActive] = useState(0);

  if (images.length === 0) {
    return <div className="mt-10 border border-line rounded-sm bg-black-raised flex justify-center py-14">{fallback}</div>;
  }

  return (
    <div className="mt-10">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={images[active]} alt={alt} className="w-full rounded-sm border border-line object-cover aspect-video" />
      {images.length > 1 ? (
        <div className="mt-3 flex gap-3 flex-wrap">
          {images.map((img, i) => (
            <button
              key={img + i}
              type="button"
              onClick={() => setActive(i)}
              className={`w-16 h-16 rounded-sm overflow-hidden border transition-colors ${
                i === active ? "border-purple-strong" : "border-line hover:border-line-soft"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
