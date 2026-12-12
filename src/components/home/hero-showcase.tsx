import Link from "next/link";
import { Container } from "@/components/ui/primitives";

export function HeroShowcase({
  heroImage = "/images/hero/hero-custom.jpg",
}: {
  heroImage?: string;
}) {
  return (
    <section
      id="hero-section"
      className="relative h-[100svh] w-full overflow-hidden bg-[#111111] text-white md:h-[max(580px,min(100vh,56.25vw))]"
    >
      <div className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={heroImage}
          alt="Oren chewable recovery tablets poured from a frosted glass bottle"
          fetchPriority="high"
          className="h-full w-full object-cover object-[50%_38%]"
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
          <h1 className="m-0 text-[min(34px,8.2vw)] font-light leading-[1.04] tracking-[-0.025em] text-white md:text-[clamp(40px,3.7vw,62px)]">
            India&apos;s <strong className="font-medium">New Standard</strong>
            <br />
            of Recovery
          </h1>

          <p className="mt-3 text-[16px] font-light leading-[1.35] text-white/90 md:mt-4 md:text-[18px]">
            Recovery for those who train daily.
          </p>

          <p className="mt-2 text-[11px] font-normal uppercase tracking-[0.12em] text-white/80 md:text-[12px]">
            Zero melatonin, imported Tart Cherry
          </p>

          <div className="mt-5 md:mt-[26px]">
            <Link
              href="/#range"
              className="inline-flex h-[46px] items-center justify-center rounded-[3px] bg-white px-9 text-[11px] font-medium uppercase tracking-[0.14em] text-[#111111] transition-colors duration-200 [text-shadow:none] hover:bg-[#EAEAEA]"
            >
              Explore range
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
