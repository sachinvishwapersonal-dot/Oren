import Link from "next/link";
import type { Metadata } from "next";
import { ExploreSystemSection } from "@/components/home/explore-system";
import { FaqSection } from "@/components/home/faq-section";
import { HeroShowcase } from "@/components/home/hero-showcase";
import { MagnesiumTabs } from "@/components/home/magnesium-tabs";
import { ProductCard } from "@/components/product/product-card";
import { ScienceSection } from "@/components/home/science-section";
import { TrustStrip } from "@/components/home/trust-strip";
import { JsonLd } from "@/components/ui/json-ld";
import { ArrowIcon } from "@/components/ui/icons";
import { ButtonLink, Container, SectionHeading } from "@/components/ui/primitives";
import { getProduct, products } from "@/data/products";
import { faqs } from "@/data/site";

export const metadata: Metadata = {
  title: "Recovery you can check",
  description:
    "Night Recovery Capsule and Active Recovery chewable tablets in glass bottles. Made with imported Tart Cherry, zero melatonin, and clear per-tablet labels.",
  alternates: { canonical: "/" },
};

const nightRecovery = getProduct("night-recovery")!;
const activeRecovery = getProduct("active-recovery")!;

const homepageFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function HomePage() {
  return (
    <main id="main-content">
      <JsonLd data={homepageFaq} />

      <HeroShowcase />

      <section id="range" className="bg-[var(--color-paper)] py-20 md:py-28">
        <Container>
          <SectionHeading
            title="Two recovery formulas."
            copy="Chewable tablets in glass bottles. One for evening wind-down, one for post-training sessions."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {[nightRecovery, activeRecovery].map((product, index) => (
              <ProductCard key={product.id} product={product} priority={index === 0} />
            ))}
          </div>
        </Container>
      </section>

      <TrustStrip />

      <section className="relative overflow-hidden bg-[var(--color-ink)] py-24 text-white md:py-32">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/lifestyle/lifestyle-recovery.jpg"
            alt="Oren Night Recovery Capsule glass bottle on a bedside table next to a fitness watch"
            loading="lazy"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F1E20] via-[#0F1E20]/80 to-[#0F1E20]/30" />
        </div>
        <Container className="relative z-10">
          <div className="max-w-xl">
            <h2 className="text-balance text-4xl font-bold leading-[1.04] tracking-[-0.04em] md:text-6xl">
              Overnight recovery without melatonin.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-white/80">
              100 mg imported Tart Cherry, 150 mg Magnesium Bisglycinate 22%, 100 mg KSM-66 Ashwagandha, and 50 mg L-Theanine in one chewable tablet.
            </p>
            <div className="mt-8">
              <ButtonLink href="/products/night-recovery" variant="secondary">
                Explore Night Recovery
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <ExploreSystemSection products={products} />

      <section className="bg-[var(--color-ink)] py-20 text-white md:py-28">
        <Container>
          <SectionHeading
            title="Why we built Oren."
            copy="Four common shortcuts in Indian recovery supplements we chose to leave out."
            light
          />
          <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {[
              [
                "No melatonin shortcuts",
                "Evening supplements often rely on synthetic melatonin hormones instead of non-groggy recovery nutrients.",
              ],
              [
                "Complete blends",
                "Instead of plain single-ingredient powders, each chewable tablet pairs complementary recovery actives.",
              ],
              [
                "Clear milligram labels",
                "Every active ingredient and extract standardisation percentage is listed directly per tablet.",
              ],
              [
                "Recovery taken seriously",
                "Training gets the spotlight while stress load and overnight muscle repair decide how you feel tomorrow.",
              ],
            ].map(([title, copy]) => (
              <article key={title} className="border-t border-white/20 pt-6">
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-white">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-white/70">{copy}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <ScienceSection />

      <MagnesiumTabs />

      <section className="border-y border-[var(--color-line)] bg-white py-20 md:py-24">
        <Container>
          <Link
            href="/pages/about-us"
            className="grid overflow-hidden border border-[var(--color-line)] bg-[var(--color-mist)] lg:grid-cols-[1.05fr_0.95fr]"
          >
            <div className="flex flex-col justify-between p-7 md:p-12">
              <div>
                <h2 className="text-balance text-3xl font-bold leading-tight tracking-[-0.035em] text-[var(--color-ink)] md:text-5xl">
                  Built to sit beside your fitness watch.
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-6 text-[var(--color-graphite)] md:text-base">
                  You track your training and sleep every day. Your recovery bottles should be just as clean, portable, and easy to verify.
                </p>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)]">
                About Oren <ArrowIcon size={15} />
              </span>
            </div>
            <div className="relative min-h-[280px] overflow-hidden bg-[var(--color-mist)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/lifestyle/active-lifestyle.jpg"
                alt="Oren Active Recovery glass bottle beside a black gym pouch and sports watch"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </Link>
        </Container>
      </section>

      <FaqSection title="Common questions." />

      <section id="start-here" className="bg-[var(--color-ink)] py-24 text-white md:py-28">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-balance text-4xl font-bold leading-[1.02] tracking-[-0.045em] md:text-6xl">
              Coming soon in glass bottles.
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-white/75">
              Night Recovery Capsule for evenings. Active Recovery for post-training sessions.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/products/night-recovery" variant="secondary">
                Night Recovery
              </ButtonLink>
              <ButtonLink href="/products/active-recovery" variant="light">
                Active Recovery
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
