"use client";

import { useState } from "react";
import StoreImage from "@/components/ui/StoreImage";

export default function ProductGallery({ images = [], name }) {
  const [active, setActive] = useState(0);
  const current = images[active] || images[0];

  if (!current) {
    return (
      <div className="grid aspect-[3/4] place-items-center rounded-[2rem] bg-blush font-serif text-3xl text-gold">
        {name}
      </div>
    );
  }

  return (
    <div>
      <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] bg-blush">
        <StoreImage
          src={current.url}
          alt={current.alt || name}
          fill
          priority
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      {images.length > 1 ? (
        <div className="mt-4 flex gap-3 overflow-x-auto">
          {images.map((image, index) => (
            <button
              key={`${image.url}-${index}`}
              type="button"
              onClick={() => setActive(index)}
              className={`relative h-20 w-16 shrink-0 overflow-hidden rounded-xl border ${
                index === active ? "border-gold" : "border-line"
              }`}
            >
              <StoreImage src={image.url} alt="" fill className="object-cover" sizes="64px" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
