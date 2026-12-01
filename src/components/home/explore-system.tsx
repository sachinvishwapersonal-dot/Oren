"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/data/products";
import { Container, SectionHeading } from "@/components/ui/primitives";

export function ExploreSystemSection({ products }: { products: Product[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const product = products[activeIndex] ?? products[0];

  return (
    <section id="system" className="bg-[var(--color-paper)] py-20 md:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            title="Inspect each bottle."
            copy="Switch between Night Recovery and Active Recovery to check every ingredient in milligrams per tablet."
          />
          <div
            role="tablist"
            aria-label="Select recovery formula"
            className="inline-flex border border-[var(--color-line)] bg-[var(--color-mist)] p-1"
          >
            {products.map((item, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(index)}
                  className={`px-4 py-2.5 text-sm font-semibold transition-colors ${
                    selected
                      ? "bg-[var(--color-ink)] text-white"
                      : "text-[var(--color-graphite)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {item.id === "night-recovery" ? "Night Recovery" : "Active Recovery"}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid items-stretch border border-[var(--color-line)] bg-white lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative flex flex-col justify-between border-b border-[var(--color-line)] bg-[var(--color-mist)] p-6 md:p-10 lg:border-b-0 lg:border-r">
            <div
              className="absolute inset-x-0 top-0 h-1"
              style={{ backgroundColor: product.accentHex }}
            />
            <div className="flex items-center justify-between gap-3 text-xs">
              <span className="text-[var(--color-graphite)]">
                {product.packaging}
              </span>
              <span
                className="font-semibold"
                style={{ color: product.accentHex }}
              >
                Coming soon
              </span>
            </div>

            <div className="my-6 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.image}
                alt={product.title}
                className="max-h-[380px] w-full object-contain"
              />
            </div>

            <p className="text-center text-xs text-[var(--color-graphite)]">
              {product.servings} chewable tablets ({product.servingWeight} per tablet)
            </p>
          </div>

          <div className="flex flex-col justify-between p-6 md:p-10">
            <div>
              <p
                className="text-xs font-semibold"
                style={{ color: product.accentHex }}
              >
                {product.whenToUseTag}
              </p>
              <h3 className="mt-2 text-3xl font-bold tracking-[-0.04em] text-[var(--color-ink)] md:text-4xl">
                {product.title}
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-6 text-[var(--color-graphite)] md:text-base">
                {product.whenToUse}
              </p>

              <div className="mt-6 border-y border-[var(--color-line)] py-5">
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--color-graphite)]">
                  <span>Ingredient</span>
                  <span>{product.formulaTableUnit}</span>
                </div>
                <div className="mt-3 space-y-2.5">
                  {product.formulaBreakdown.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-baseline justify-between gap-4 text-sm"
                    >
                      <span className="font-medium text-[var(--color-ink)]">
                        {item.name}
                      </span>
                      <span className="shrink-0 font-semibold text-[var(--color-ink)]">
                        {item.amount}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {product.useCases.map((useCase) => (
                  <span
                    key={useCase}
                    className="border border-[var(--color-line)] bg-[var(--color-mist)] px-3 py-1 text-xs font-medium text-[var(--color-ink)]"
                  >
                    {useCase}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/products/${product.handle}`}
                className="inline-flex min-h-12 items-center justify-center bg-[var(--color-ink)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:opacity-90"
              >
                Open {product.id === "night-recovery" ? "Night Recovery" : "Active Recovery"}
              </Link>
              <Link
                href="/collections/all-products"
                className="inline-flex min-h-12 items-center justify-center border border-[var(--color-ink)] bg-white px-6 py-3 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-ink)] hover:text-white"
              >
                View all products
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
