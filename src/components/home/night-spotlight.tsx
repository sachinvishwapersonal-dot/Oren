import Link from "next/link";
import { sectionEyebrows } from "@/data/site";
import { Container, Eyebrow } from "@/components/ui/primitives";

export function NightSpotlight() {
  return (
    <section
      aria-label="Night Recovery Capsule spotlight"
      className="relative overflow-hidden bg-night text-white"
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/lifestyle/night-spotlight-1280.webp"
          alt="Oren Night Recovery Capsule frosted glass bottle illuminated on a dark studio spotlight stage"
          loading="lazy"
          className="h-full w-full object-cover object-bottom"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[58%] bg-[linear-gradient(to_bottom,var(--color-night)_0%,rgba(5,5,5,0.82)_42%,rgba(5,5,5,0)_100%)]"
        />
      </div>

      <Container className="relative z-10 flex flex-col items-center pt-16 text-center md:pt-24">
        <Eyebrow light className="mb-4">{sectionEyebrows.spotlight}</Eyebrow>
        <h2 className="m-0 max-w-[16ch] text-balance text-[clamp(30px,5.2vw,54px)] font-light leading-[1.08] tracking-[-0.03em] text-white">
          Overnight recovery, without melatonin.
        </h2>

        <p className="mt-4 max-w-[46ch] text-pretty text-[14px] font-light leading-[1.55] text-white/80 md:text-[16px]">
          100 mg imported Tart Cherry, 150 mg Magnesium Bisglycinate 22%, 100 mg KSM-66 Ashwagandha, and 50 mg L-Theanine in one chewable tablet.
        </p>

        <div className="mt-6 pb-[54vw] md:mt-7 md:pb-[max(410px,26vw)]">
          <Link
            href="/products/night-recovery"
            className="inline-flex h-[44px] items-center justify-center rounded-[3px] bg-white px-8 text-[12px] font-medium uppercase tracking-[0.14em] text-ink transition-colors duration-200 hover:bg-silver"
          >
            Explore Night Recovery
          </Link>
        </div>
      </Container>
    </section>
  );
}
