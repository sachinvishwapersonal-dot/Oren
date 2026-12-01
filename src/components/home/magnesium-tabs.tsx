"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { scienceCards } from "@/data/site";
import { Container, SectionHeading } from "@/components/ui/primitives";

export function MagnesiumTabs() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const form = scienceCards[active];

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (index + 1) % scienceCards.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (index - 1 + scienceCards.length) % scienceCards.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = scienceCards.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section id="ingredients" className="bg-[var(--color-mist)] py-20 md:py-28">
      <Container>
        <SectionHeading
          title="Where each active works."
          copy="Select an ingredient to see its role in recovery and what it supports."
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div>
            <div
              role="tablist"
              aria-label="Active ingredients"
              className="flex flex-col border-t border-[var(--color-line)]"
            >
              {scienceCards.map((item, index) => (
                <button
                  key={item.id}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  id={`ingredient-tab-${item.id}`}
                  role="tab"
                  aria-selected={active === index}
                  aria-controls={`ingredient-panel-${item.id}`}
                  tabIndex={active === index ? 0 : -1}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                  className={`flex items-center justify-between border-b border-[var(--color-line)] py-5 text-left transition-colors duration-200 ${
                    active === index
                      ? "text-[var(--color-ink)]"
                      : "text-[var(--color-graphite)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`h-2 w-2 shrink-0 ${
                        active === index
                          ? "bg-[var(--color-signal)]"
                          : "bg-[var(--color-line)]"
                      }`}
                    />
                    <span className="text-base font-semibold tracking-[-0.02em] md:text-lg">
                      {item.title}
                    </span>
                  </span>
                  <span className="text-xs text-[var(--color-graphite)]">
                    {item.dose}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div
            id={`ingredient-panel-${form.id}`}
            role="tabpanel"
            aria-labelledby={`ingredient-tab-${form.id}`}
            className="grid gap-8 border border-[var(--color-line)] bg-white p-7 md:grid-cols-[0.75fr_1.25fr] md:items-center md:p-10"
          >
            <div className="flex aspect-square items-center justify-center bg-white p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={form.illustration}
                alt={form.alt}
                className="h-full max-h-56 w-full object-contain mix-blend-multiply"
              />
            </div>

            <div>
              <p className="text-xs font-semibold text-[var(--color-signal)]">
                {form.dose}
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-[-0.035em] text-[var(--color-ink)] md:text-3xl">
                {form.title}
              </h3>
              <p className="mt-3 text-sm text-[var(--color-graphite)]">
                Target: <strong className="font-semibold text-[var(--color-ink)]">{form.whereItWorks}</strong>
              </p>

              <p className="mt-4 text-sm leading-6 text-[var(--color-graphite)]">
                {form.copy}
              </p>

              <div className="mt-6 border-t border-[var(--color-line)] pt-4">
                <p className="text-xs font-semibold text-[var(--color-graphite)]">
                  What to expect
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--color-ink)]">
                  {form.whatYouFeel}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
