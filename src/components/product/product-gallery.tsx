"use client";

import { useState } from "react";
import type { Product } from "@/data/products";

export function ProductGallery({ product }: { product: Product }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const items = product.gallery;
  const activeItem = items[activeIndex] ?? items[0];

  return (
    <div>
      <div
        id={`product-gallery-stage-${product.id}`}
        role="region"
        aria-label={`${product.title}, ${activeItem.label}`}
        className="relative isolate aspect-square overflow-hidden border border-[var(--color-line)] bg-white"
      >
        <div
          className="absolute inset-x-0 top-0 z-10 h-1.5"
          style={{ backgroundColor: product.accentHex }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={activeItem.src}
          src={activeItem.src}
          alt={activeItem.alt}
          className="h-full w-full object-cover"
        />
      </div>

      <div
        className="mt-3 grid grid-cols-4 gap-2.5"
        role="tablist"
        aria-label={`${product.title} media gallery`}
      >
        {items.map((item, index) => {
          const isActive = activeIndex === index;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`product-gallery-stage-${product.id}`}
              onClick={() => setActiveIndex(index)}
              className={`relative overflow-hidden border text-left transition-opacity ${
                isActive
                  ? "border-[var(--color-ink)] opacity-100"
                  : "border-[var(--color-line)] opacity-75 hover:opacity-100"
              }`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-mist)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="bg-white px-2 py-1.5">
                <p className="truncate text-[11px] font-medium text-[var(--color-ink)]">
                  {item.label}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
