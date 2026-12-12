import Link from "next/link";
import { sectionEyebrows } from "@/data/site";
import { Container, Eyebrow } from "@/components/ui/primitives";

export function HeroShowcase({
  heroImage = "/images/hero/hero-desktop-1280.webp",
}: {
  heroImage?: string;
}) {
  return (
    <section
      id="hero-section"
      className="relative h-[100svh] w-full overflow-hidden bg-ink text-white md:h-[max(580px,min(100vh,56.25vw))]"
    >
      <div className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={heroImage}
          alt="Oren Night Recovery glass bottle beside a fitness band on a slate tile"
          fetchPriority="high"
          className="h-full w-full object-cover object-[77%_42%] md:object-[60%_50%]"
        />
        {/* Subtle top scrim for floating white wordmark and nav pill */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[32%] bg-[linear-gradient(to_bottom,rgba(0,0,0,0.52)_0%,rgba(0,0,0,0.18)_48%,rgba(0,0,0,0)_100%)]"
        />
        {/* Mobile bottom fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(10,10,10,0.88)_0%,rgba(10,10,10,0.74)_30%,rgba(10,10,10,0.48)_50%,rgba(10,10,10,0.16)_65%,rgba(10,10,10,0)_76%)] md:hidden"
        />
        {/* Desktop bottom-left radial spotlight fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden md:block md:bg-[radial-gradient(92%_112%_at_0%_100%,rgba(10,10,10,0.9)_0%,rgba(10,10,10,0.72)_38%,rgba(10,10,10,0.28)_66%,rgba(10,10,10,0)_88%),linear-gradient(to_top,rgba(10,10,10,0.45)_0%,rgba(10,10,10,0)_38%)]"
        />
      </div>

      <Container className="relative z-10 flex h-full items-end pb-12 md:pb-[clamp(44px,6.5vh,64px)]">
        <div className="flex w-full max-w-[620px] flex-col items-center text-center [text-shadow:0_1px_14px_rgba(0,0,0,0.35)] md:items-start md:text-left">
          <Eyebrow light className="mb-4">{sectionEyebrows.hero}</Eyebrow>
          <h1 className="m-0 text-[min(34px,8.2vw)] font-light leading-[1.04] tracking-[-0.025em] text-white md:text-[clamp(40px,3.7vw,62px)]">
            Recovery you
            <br />
            <strong className="font-medium">can check.</strong>
          </h1>

          <p className="mt-3 text-[16px] font-light leading-[1.35] text-white/90 md:mt-4 md:text-[18px]">
            Two chewable formulas. Every milligram on the label.
          </p>

          <p className="mt-2 font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-white/75">
            Zero melatonin · Imported tart cherry
          </p>

          <div className="mt-5 md:mt-[26px]">
            <Link
              href="/#range"
              className="inline-flex h-[46px] items-center justify-center rounded-[3px] bg-white px-9 text-[12px] font-medium uppercase tracking-[0.14em] text-ink transition-colors duration-200 [text-shadow:none] hover:bg-silver"
            >
              Explore range
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
