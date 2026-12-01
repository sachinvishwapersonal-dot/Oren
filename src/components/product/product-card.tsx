"use client";

import Link from "next/link";
import type { Product } from "@/data/products";

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  return (
    <article className="group flex min-w-0 flex-col border border-[var(--color-line)] bg-white">
      <div className="relative overflow-hidden bg-[var(--color-mist)]">
        <Link
          href={`/products/${product.handle}`}
          aria-label={`View ${product.title}`}
          className="relative block aspect-square w-full overflow-hidden"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={product.title}
            loading={priority ? "eager" : "lazy"}
            className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-0"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.hoverImage}
            alt={`${product.title} lifestyle view`}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <div
            className="absolute inset-x-0 top-0 h-1"
            style={{ backgroundColor: product.accentHex }}
          />
        </Link>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="text-[var(--color-graphite)]">
              {product.servings} chewable tablets
            </span>
            <span
              className="font-semibold"
              style={{ color: product.accentHex }}
            >
              Coming soon
            </span>
          </div>

          <h3 className="mt-3 text-2xl font-bold tracking-[-0.03em] text-[var(--color-ink)]">
            <Link href={`/products/${product.handle}`}>{product.title}</Link>
          </h3>
          <p className="mt-2 text-sm leading-6 text-[var(--color-graphite)]">
            {product.subtitle}
          </p>

          <ul className="mt-5 space-y-2 border-t border-[var(--color-line)] pt-4 text-sm text-[var(--color-ink)]">
            {product.highlights.slice(0, 3).map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span
                  className="h-1.5 w-1.5 shrink-0"
                  style={{ backgroundColor: product.accentHex }}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 border-t border-[var(--color-line)] pt-5">
          <Link
            href={`/products/${product.handle}`}
            className="inline-flex h-12 w-full items-center justify-center bg-[var(--color-ink)] text-sm font-semibold text-white transition-colors hover:opacity-90"
          >
            View formula
          </Link>
        </div>
      </div>
    </article>
  );
}
