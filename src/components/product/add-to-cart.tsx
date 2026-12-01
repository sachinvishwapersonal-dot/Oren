"use client";

import Link from "next/link";
import type { Product } from "@/data/products";

export function AddToCart({ product }: { product: Product }) {
  return (
    <div className="mt-8 border border-[var(--color-line)] bg-[var(--color-mist)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p
            className="text-xs font-semibold"
            style={{ color: product.accentHex }}
          >
            Coming soon
          </p>
          <p className="mt-1 text-sm text-[var(--color-graphite)]">
            {product.title} ({product.servings} chewable tablets) is in pre-launch preparation.
          </p>
        </div>
        <Link
          href="/pages/contact"
          className="inline-flex h-12 shrink-0 items-center justify-center bg-[var(--color-ink)] px-6 text-sm font-semibold text-white transition-colors hover:opacity-90"
        >
          Contact us
        </Link>
      </div>
    </div>
  );
}
