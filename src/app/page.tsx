import type { Metadata } from "next";
import { ClosingCta } from "@/components/home/closing-cta";
import { ExploreSystemSection } from "@/components/home/explore-system";
import { FaqSection } from "@/components/home/faq-section";
import { HeroShowcase } from "@/components/home/hero-showcase";
import { IndustryProblem } from "@/components/home/industry-problem";
import { InterventionSection } from "@/components/home/intervention-section";
import { LifestyleStrip } from "@/components/home/lifestyle-strip";
import { MagnesiumTabs } from "@/components/home/magnesium-tabs";
import { NightSpotlight } from "@/components/home/night-spotlight";
import { ProductCard } from "@/components/product/product-card";
import { ScienceSection } from "@/components/home/science-section";
import { StoryFeature } from "@/components/home/story-feature";
import { SupportingFormula } from "@/components/home/supporting-formula";
import { TrustStrip } from "@/components/home/trust-strip";
import { JsonLd } from "@/components/ui/json-ld";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { getProduct } from "@/data/products";
import { faqs, sectionEyebrows } from "@/data/site";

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

      {/* Block 1: Hero */}
      <HeroShowcase />

      {/* Block 2: Daily ritual gallery strip */}
      <LifestyleStrip />

      {/* Block 3: The range */}
      <section id="range" className="bg-white pb-8 pt-10 md:pb-12 md:pt-14">
        <Container>
          <div className="mb-7 md:mb-9">
            <Eyebrow className="mb-4">{sectionEyebrows.range}</Eyebrow>
            <h2 className="m-0 text-[clamp(26px,4.5vw,42px)] font-light leading-[1.1] tracking-[-0.03em] text-ink">
              Two formulas. One routine.
            </h2>
            <p className="mt-3 max-w-[40ch] text-[17px] font-light leading-[1.32] text-ink md:text-[20px]">
              One chewable for the evening, one for after training. Both in glass bottles, both fully labelled.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {[nightRecovery, activeRecovery].map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </Container>
      </section>

      {/* Block 4: 5-column Trust Strip */}
      <TrustStrip />

      {/* Block 5: Dark Spotlight Banner */}
      <NightSpotlight />

      {/* Block 6: Explore the System (+ expandable rows) */}
      <ExploreSystemSection />

      {/* Block 7: Supporting System Feature (Active Recovery) */}
      <SupportingFormula />

      {/* Block 8: The Oren Intervention */}
      <InterventionSection />

      {/* Block 9: 16:9 Lifestyle Story Feature */}
      <StoryFeature />

      {/* Block 10: Industry Problem (Pure-white 2x2 numbered 01-04) */}
      <IndustryProblem />

      {/* Block 11: Ingredient Anatomy Split */}
      <MagnesiumTabs />

      {/* Block 12: 4-Column Science Cards */}
      <ScienceSection />

      {/* Block 13: Dark Full-Bleed FAQ */}
      <FaqSection />

      {/* Block 14: Pure-White Closing Statement */}
      <ClosingCta />
    </main>
  );
}
