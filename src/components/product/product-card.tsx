"use client";

import Link from "next/link";
import type { Product } from "@/data/products";

const cardMeta: Record<
  string,
  {
    primaryTag: string;
    primaryTagBg: string;
    secondaryTag: string;
    functionTitle: string;
    chips: string[];
  }
> = {
  "night-recovery": {
    primaryTag: "Tart Cherry",
    primaryTagBg: "#B3263E",
    secondaryTag: "Zero Melatonin",
    functionTitle: "Evening Wind-Down",
    chips: ["100mg Tart Cherry", "150mg Magnesium", "100mg KSM-66"],
  },
  "active-recovery": {
    primaryTag: "Tart Cherry",
    primaryTagBg: "#111111",
    secondaryTag: "Post-Training",
    functionTitle: "Muscle & Daily Repair",
    chips: ["200mg Tart Cherry", "200mg L-Glutamine", "40mg Vit C + Zinc"],
  },
};

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const meta = cardMeta[product.handle] ?? {
    primaryTag: product.flavour,
    primaryTagBg: "#111111",
    secondaryTag: product.packaging,
    functionTitle: product.whenToUseTag,
    chips: product.highlights.slice(0, 3),
  };

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-[4px] bg-[#F2F2F2] pb-[22px]">
      <Link
        href={`/products/${product.handle}`}
        aria-label={`View ${product.title}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-[#EBEBEB]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.title}
          loading={priority ? "eager" : "lazy"}
          className="h-full w-full object-cover transition-all duration-300 group-hover:scale-[1.03] group-hover:opacity-0"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.hoverImage}
          alt={`${product.title} lifestyle view`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-300 group-hover:scale-[1.03] group-hover:opacity-100"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between px-4 pt-5 md:px-6">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-1.5">
            <span
              className="inline-flex items-center rounded-[2px] px-2.5 py-[3px] text-[11px] font-medium uppercase tracking-[0.06em] text-white"
              style={{ backgroundColor: meta.primaryTagBg }}
            >
              {meta.primaryTag}
            </span>
            <span
              aria-hidden="true"
              className="text-[11px] font-normal leading-none text-[#111111]"
            >
              +
            </span>
            <span className="inline-flex items-center rounded-[2px] border border-black/12 bg-white px-2.5 py-[3px] text-[11px] font-normal uppercase tracking-[0.06em] text-[#111111]">
              {meta.secondaryTag}
            </span>
          </div>

          <h3 className="m-0 text-[18px] font-medium leading-[1.24] tracking-[-0.02em] text-[#111111] md:text-[20px]">
            <Link href={`/products/${product.handle}`} className="hover:opacity-75">
              {product.title}
            </Link>
          </h3>

          <p className="mt-1 text-[16px] font-light leading-[1.28] tracking-[-0.01em] text-[#111111] md:text-[17px]">
            {meta.functionTitle}
          </p>

          <p className="mt-1 text-[13px] font-light leading-[1.4] text-[#666666]">
            {product.subtitle}
          </p>

          <ul className="mt-4 flex flex-wrap gap-1.5 p-0">
            {meta.chips.map((chip) => (
              <li
                key={chip}
                className="rounded-[3px] bg-white px-2.5 py-[7px] text-[11px] font-normal uppercase tracking-[0.05em] text-[#111111] whitespace-nowrap"
              >
                {chip}
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap items-center gap-1.5 text-[11px] font-normal uppercase tracking-[0.06em]">
            <span className="rounded-[3px] bg-[#111111] px-2.5 py-[7px] text-white whitespace-nowrap">
              Coming soon
            </span>
            <span className="rounded-[3px] bg-[#111111] px-2.5 py-[7px] text-white whitespace-nowrap">
              {product.servings} chewable tablets
            </span>
          </div>
        </div>

        <div className="mt-4">
          <Link
            href={`/products/${product.handle}`}
            className="inline-flex h-[42px] items-center justify-center rounded-[3px] bg-[#111111] px-7 text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:bg-[#2A2A2A]"
          >
            View formula
          </Link>
        </div>
      </div>
    </article>
  );
}
