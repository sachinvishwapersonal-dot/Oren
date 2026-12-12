import type { Product } from "@/data/products";

export type ProductArtView = "front" | "formula" | "format";

export function ProductArt({
  product,
  className = "",
  priority = false,
  view = "front",
}: {
  product: Product;
  className?: string;
  priority?: boolean;
  view?: ProductArtView;
}) {
  const viewIndex = view === "front" ? 0 : view === "formula" ? 1 : 2;
  const mediaItem = product.gallery[viewIndex] ?? product.gallery[0];
  const primarySrc = mediaItem?.src ?? product.image;

  return (
    <div
      className={`relative isolate aspect-square overflow-hidden bg-[var(--color-mist)] ${className}`}
      data-priority={priority}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={primarySrc}
        alt={mediaItem?.alt ?? product.title}
        loading={priority ? "eager" : "lazy"}
        className="h-full w-full object-cover"
      />
      <div
        className={`absolute inset-x-0 top-0 h-1 ${
          product.id === "night-recovery" ? "bg-accent-night" : "bg-accent-active"
        }`}
      />
    </div>
  );
}
