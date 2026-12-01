"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Product } from "@/data/products";
import { Container } from "@/components/ui/primitives";

export function StickyProductBar({ product }: { product: Product }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 620);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[70] border-t border-[var(--color-line)] bg-white/95 py-3 backdrop-blur-md"
      role="region"
      aria-label={`Launch status bar for ${product.title}`}
    >
      <Container>
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-[var(--color-ink)] md:text-base">
              {product.title}
            </p>
            <p className="truncate text-xs text-[var(--color-graphite)]">
              {product.servings} chewable tablets in a glass bottle
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-4">
            <span
              className="hidden text-xs font-semibold sm:inline"
              style={{ color: product.accentHex }}
            >
              Coming soon
            </span>
            <Link
              href="/pages/contact"
              className="flex h-11 items-center justify-center bg-[var(--color-ink)] px-5 text-sm font-semibold text-white transition-colors hover:opacity-90"
            >
              Contact us
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
