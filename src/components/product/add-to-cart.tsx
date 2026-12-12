"use client";

import Link from "next/link";
import type { Product } from "@/data/products";

export function AddToCart({ product }: { product: Product }) {
  return (
    <div className="mt-8 border border-[var(--color-line)] bg-[var(--color-mist)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="rounded-[3px] bg-[#111111] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-white inline-flex">
            Coming soon
          </p>
          <p className="mt-1 text-sm text-[var(--color-graphite)]">
            {product.title} ({product.servings} chewable tablets) is in pre-launch preparation.
          </p>
        </div>
        <Link
          href="/pages/contact"
          className="inline-flex h-[46px] shrink-0 items-center justify-center rounded-[3px] bg-[#111111] px-6 text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-black"
        >
          Contact us
        </Link>
      </div>
    </div>
  );
}
