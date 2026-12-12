"use client";

import Link from "next/link";
import { useState } from "react";
import { exploreSystemRows } from "@/data/products";
import { sectionEyebrows } from "@/data/site";
import { Container, Eyebrow } from "@/components/ui/primitives";

const rowBadges: Record<
  string,
  { primary: string; primaryBg: string; secondary: string }
> = {
  "night-recovery": {
    primary: "Tart Cherry",
    primaryBg: "var(--color-accent-night)",
    secondary: "Zero Melatonin",
  },
  "active-recovery": {
    primary: "Tart Cherry",
    primaryBg: "var(--color-ink)",
    secondary: "Post-Training",
  },
};

export function ExploreSystemSection() {
  const [openHandle, setOpenHandle] = useState<string | null>(null);

  function toggleRow(handle: string) {
    setOpenHandle((current) => (current === handle ? null : handle));
  }

  return (
    <section id="system" className="bg-white pb-12 pt-10 md:pb-16 md:pt-14">
      <Container>
        <div className="mb-6 md:mb-9">
          <Eyebrow className="mb-4">{sectionEyebrows.explore}</Eyebrow>
          <h2 className="m-0 text-[clamp(26px,4.5vw,44px)] font-light leading-[1.1] tracking-[-0.03em] text-ink">
            What each tablet holds
          </h2>
        </div>

        <div className="border-t border-ink/16">
          {exploreSystemRows.map((row) => {
            const isOpen = openHandle === row.handle;
            const badge = rowBadges[row.handle] ?? {
              primary: "Tart Cherry",
              primaryBg: "var(--color-ink)",
              secondary: "Chewable Tablets",
            };

            return (
              <div
                key={row.handle}
                className="border-b border-ink/16"
              >
                <button
                  type="button"
                  onClick={() => toggleRow(row.handle)}
                  aria-expanded={isOpen}
                  aria-controls={`explore-panel-${row.handle}`}
                  className="group -mx-3 flex w-[calc(100%+24px)] items-center justify-between gap-4 rounded-[4px] px-3 py-5 text-left transition-colors duration-200 hover:bg-mist md:-mx-4 md:w-[calc(100%+32px)] md:px-4 md:py-6"
                >
                  <div className="min-w-0">
                    <p className="m-0 text-[18px] font-normal leading-[1.18] tracking-[-0.015em] text-ink md:text-[21px]">
                      {row.title}
                    </p>
                    <p className="mt-1 text-[12px] font-normal uppercase tracking-[0.09em] text-graphite">
                      {row.eyebrow}
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                      <span
                        className="inline-flex h-[24px] items-center rounded-[2px] px-2.5 text-[12px] font-medium uppercase tracking-[0.06em] text-white"
                        style={{ backgroundColor: badge.primaryBg }}
                      >
                        {badge.primary}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-[12px] font-normal leading-none text-ink"
                      >
                        +
                      </span>
                      <span className="inline-flex h-[24px] items-center rounded-[3px] border border-ink/14 bg-white px-2.5 text-[12px] font-normal uppercase tracking-[0.06em] text-ink">
                        {badge.secondary}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3.5">
                    <span className="hidden text-[12px] font-normal uppercase tracking-[0.1em] text-ink opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 md:inline-block md:translate-x-1.5">
                      {isOpen ? "Close" : "Inspect"}
                    </span>
                    <span
                      aria-hidden="true"
                      className="relative block h-[34px] w-[34px] shrink-0 rounded-full border border-ink/25 transition-colors duration-200 group-hover:border-ink group-hover:bg-ink md:h-[38px] md:w-[38px]"
                    >
                      <span className="absolute left-1/2 top-1/2 block h-[1.5px] w-4 -translate-x-1/2 -translate-y-1/2 bg-ink transition-colors duration-200 group-hover:bg-white md:w-[18px]" />
                      <span
                        className={`absolute left-1/2 top-1/2 block h-4 w-[1.5px] -translate-x-1/2 -translate-y-1/2 bg-ink transition-all duration-200 group-hover:bg-white md:h-[18px] ${
                          isOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
                        }`}
                      />
                    </span>
                  </div>
                </button>

                <div
                  id={`explore-panel-${row.handle}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="flex flex-col gap-6 pb-7 pt-2 md:flex-row md:items-start md:gap-10 md:pb-9">
                      <Link
                        href={row.href}
                        className="block w-full shrink-0 overflow-hidden rounded-[4px] bg-mist md:w-[32%] md:max-w-[380px]"
                      >
                        <div className="aspect-square w-full overflow-hidden">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={row.image}
                            alt={row.imageAlt}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                          />
                        </div>
                      </Link>

                      <div className="min-w-0 flex-1">
                        <ul className="m-0 grid grid-cols-2 gap-2 p-0 sm:grid-cols-3 lg:grid-cols-5">
                          {row.stats.map((stat) => (
                            <li
                              key={stat.label}
                              className="list-none rounded-[4px] bg-mist px-3 py-3"
                            >
                              <span className="block whitespace-nowrap text-[19px] font-light leading-none tracking-[-0.02em] text-ink md:text-[21px]">
                                {stat.value}
                              </span>
                              <span className="mt-2 block text-[12px] font-normal leading-[1.35] text-graphite">
                                {stat.label}
                              </span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-4 rounded-[4px] bg-night p-4 text-white md:grid md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-8 md:px-6 md:py-5">
                          <div>
                            <p className="m-0 text-[12px] font-normal uppercase tracking-[0.1em] text-on-dark-muted">
                              Per-tablet breakdown ({row.dosageUnit})
                            </p>
                            <p className="mt-2 max-w-[52ch] text-[14px] font-light leading-[1.5] text-white/90 md:text-[15px]">
                              {row.summary}
                            </p>
                          </div>
                          <div className="mt-4 flex items-center gap-5 border-t border-white/15 pt-3 md:mt-0 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                            <div>
                              <span className="block text-[22px] font-light leading-none text-white">
                                30
                              </span>
                              <span className="mt-1.5 block text-[12px] text-on-dark-muted">
                                Chewable tablets
                              </span>
                            </div>
                            <div className="border-l border-white/20 pl-5">
                              <span className="block text-[14px] font-normal text-white">
                                Glass bottle
                              </span>
                              <span className="mt-1.5 block text-[12px] text-on-dark-muted">
                                Full mg label
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-5">
                          <p className="m-0 text-[12px] font-normal uppercase tracking-[0.1em] text-graphite">
                            When to use
                          </p>
                          <ul className="m-0 mt-2 flex flex-wrap gap-2 p-0">
                            {row.whenToUse.map((chip) => (
                              <li
                                key={chip}
                                className="list-none rounded-[4px] border border-ink/25 px-3.5 py-2 text-[12px] font-normal uppercase tracking-[0.06em] text-ink"
                              >
                                {chip}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-5 flex flex-wrap gap-2.5">
                          <Link
                            href={row.href}
                            className="inline-flex h-[42px] items-center justify-center rounded-[3px] bg-ink px-7 text-[12px] font-medium uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:bg-ink-hover"
                          >
                            View {row.title}
                          </Link>
                          <Link
                            href="/collections/all-products"
                            className="inline-flex h-[42px] items-center justify-center rounded-[3px] bg-mist px-6 text-[12px] font-medium uppercase tracking-[0.12em] text-ink transition-colors duration-200 hover:bg-silver"
                          >
                            Compare both
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
