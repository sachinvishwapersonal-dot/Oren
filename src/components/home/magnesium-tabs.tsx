"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { anatomyIngredients, sectionEyebrows } from "@/data/site";
import { Container, Eyebrow } from "@/components/ui/primitives";

const shortTabLabels = [
  "Tart Cherry",
  "Magnesium",
  "KSM-66",
  "L-Glutamine",
];

export function MagnesiumTabs() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const item = anatomyIngredients[active] ?? anatomyIngredients[0];

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (index + 1) % anatomyIngredients.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (index - 1 + anatomyIngredients.length) % anatomyIngredients.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = anatomyIngredients.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section
      id="ingredients"
      aria-label="Ingredient breakdown"
      className="bg-white py-14 md:py-20"
    >
      <Container>
        <div className="mx-auto flex max-w-[720px] flex-col items-center text-center">
          <Eyebrow className="mb-4">{sectionEyebrows.anatomy}</Eyebrow>
          <h2 className="m-0 max-w-[20ch] text-balance text-[clamp(28px,4.5vw,48px)] font-light leading-[1.08] tracking-[-0.03em] text-ink">
            Four actives, each with a clear job
          </h2>
        </div>

        <div className="mt-10 border-t border-ink/20 pt-8 md:mt-12 md:pt-12">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
            <div className="flex flex-col items-center">
              <div className="flex aspect-square w-full max-w-[380px] items-center justify-center bg-white p-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.illustration}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full max-h-[300px] w-full object-contain mix-blend-multiply"
                />
              </div>
              <p className="m-0 mt-4 text-center text-[12px] font-normal text-graphite">
                {item.whereItWorks}
              </p>
            </div>

            <div>
              <p className="m-0 text-[13px] font-light text-graphite">
                Pick an ingredient to see what it does and where it works.
              </p>

              <div
                role="tablist"
                aria-label="Select active ingredient"
                className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4"
              >
                {anatomyIngredients.map((entry, index) => {
                  const selected = active === index;
                  return (
                    <button
                      key={entry.id}
                      ref={(element) => {
                        tabRefs.current[index] = element;
                      }}
                      id={`ingredient-tab-${entry.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls={`ingredient-panel-${entry.id}`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActive(index)}
                      onKeyDown={(event) => onKeyDown(event, index)}
                      className={`rounded-[3px] border px-3 py-2.5 text-center text-[12px] font-normal transition-colors duration-150 ${
                        selected
                          ? "border-ink bg-ink text-white"
                          : "border-ink/35 bg-white text-ink hover:border-ink"
                      }`}
                    >
                      {shortTabLabels[index] ?? entry.title}
                    </button>
                  );
                })}
              </div>

              <div
                id={`ingredient-panel-${item.id}`}
                role="tabpanel"
                aria-labelledby={`ingredient-tab-${item.id}`}
                className="mt-6"
              >
                <p className="m-0 text-[12px] font-normal text-graphite">
                  {item.dose}
                </p>

                <h3 className="m-0 mt-2 text-[26px] font-light leading-[1.1] tracking-[-0.02em] text-ink md:text-[32px]">
                  {item.title}
                </h3>

                <p className="mt-3 max-w-[48ch] text-[15px] font-light leading-[1.55] text-ink-body">
                  {item.copy}
                </p>

                <div className="mt-6 rounded-[4px] border border-silver bg-white px-5 py-4">
                  <p className="m-0 text-[12px] font-normal text-graphite">
                    What you feel
                  </p>
                  <p className="m-0 mt-1.5 text-[15px] font-normal text-ink">
                    {item.whatYouFeel}
                  </p>
                </div>

                <div className="mt-6">
                  <Link
                    href="/collections/all-products"
                    className="inline-flex h-[42px] items-center justify-center rounded-[3px] bg-ink px-7 text-[12px] font-medium uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-ink-hover"
                  >
                    Explore both formulas
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
