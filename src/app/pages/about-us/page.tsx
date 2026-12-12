import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink, Container, SectionHeading } from "@/components/ui/primitives";
import { JsonLd } from "@/components/ui/json-ld";
import { ArrowIcon } from "@/components/ui/icons";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About us",
  description: "Oren makes recovery supplements in India you can check: declared per-tablet milligram doses, standardised extracts, and clear usage limits.",
  alternates: { canonical: "/pages/about-us" },
};

const aboutPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${siteConfig.url}/pages/about-us#about`,
  url: `${siteConfig.url}/pages/about-us`,
  name: "About Us",
  isPartOf: {
    "@id": `${siteConfig.url}/#website`,
  },
  about: {
    "@id": `${siteConfig.url}/#organization`,
  },
  mainEntity: {
    "@id": `${siteConfig.url}/#organization`,
  },
};

export default function AboutPage() {
  return (
    <main id="main-content" className="pt-28 md:pt-32">
      <JsonLd data={aboutPageJsonLd} />
      <section className="bg-[var(--color-ink)] py-16 text-white md:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h1 className="text-balance text-5xl font-light leading-[1.08] tracking-[-0.03em] md:text-7xl">
                Recovery, with the numbers shown.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/70">
                Oren makes chewable recovery tablets in glass bottles with clear milligram disclosures, standardised extracts, and honest guidance on when to use them.
              </p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden border border-white/15">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero/hero-dual-bottles-1280.webp"
                alt="Both Oren glass bottles, Night Recovery Capsule and Active Recovery"
                loading="eager"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[var(--color-paper)] py-20 md:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <SectionHeading
              title="Why Oren exists."
            />
            <div className="space-y-6 text-base leading-7 text-[var(--color-graphite)]">
              <p>
                Indian supplement buyers face labels that are hard to trust, vague extract listings that obscure actual standardisation percentages, and promises bigger than ingredient science.
              </p>
              <p>
                Oren is built around a narrower, verifiable standard: show the exact milligram dose and extract standardisation on the front, and explain when a product is worth taking (and when rest or food is enough).
              </p>
              <p>
                Every final formula, label, and statement goes through Indian food-regulatory review and accredited batch testing before commercial release.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[var(--color-mist)] py-20 md:py-28">
        <Container>
          <SectionHeading title="Four brand pillars." />
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Imported Tart Cherry", "Present at 100 mg per tab in Night Recovery and 200 mg per tablet in Active Recovery."],
              ["All-in-one recovery blends", "Complete daily and evening formulas rather than basic single-ingredient powders."],
              ["Zero melatonin, clean labels", "Every milligram and extract standardisation declared on the front with zero hidden blends."],
              ["Chewable glass bottles", "Glass bottles designed for your bedside table and gym bag without needing a shaker."],
            ].map(([title, copy]) => (
              <article key={title} className="border-t border-[var(--color-ink)] pt-6">
                <h2 className="text-xl font-medium tracking-[-0.02em]">
                  {title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-[var(--color-graphite)]">
                  {copy}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[var(--color-paper)] py-20 md:py-28">
        <Container>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["150 mg", "Magnesium Bisglycinate 22% in Night Recovery"],
              ["100 mg", "KSM-66 Ashwagandha (5% Withanolides)"],
              ["200 mg", "Tart Cherry & L-Glutamine in Active Recovery"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="border border-[var(--color-line)] bg-white p-7"
              >
                <p className="text-5xl font-light tracking-[-0.03em]">{value}</p>
                <p className="mt-4 text-sm text-[var(--color-graphite)]">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-[var(--color-line)] pt-10 md:flex-row md:items-center">
            <h2 className="max-w-2xl text-3xl font-light leading-[1.08] tracking-[-0.03em] md:text-4xl">
              Both formulas, in glass bottles.
            </h2>
            <Link
              href="/collections/all-products"
              className="inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.12em]"
            >
              Shop all products <ArrowIcon size={16} />
            </Link>
          </div>
          <ButtonLink href="/pages/contact" className="mt-8">
            Contact us
          </ButtonLink>
        </Container>
      </section>
    </main>
  );
}
