import { ButtonLink, Container } from "@/components/ui/primitives";

export function HeroShowcase({
  heroImage = "/images/hero/hero-dual-bottles.jpg",
}: {
  heroImage?: string;
}) {
  return (
    <section className="relative flex min-h-[90svh] items-end overflow-hidden bg-[var(--color-ink)] pb-16 pt-32 text-white md:items-center md:pb-24 md:pt-36">
      <div className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={heroImage}
          alt="Oren Night Recovery Capsule and Active Recovery glass bottles alongside a minimalist fitness tracker"
          fetchPriority="high"
          className="h-full w-full object-cover object-right md:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F1E20] via-[#0F1E20]/70 to-transparent md:via-[#0F1E20]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1E20] via-transparent to-[#0F1E20]/20" />
      </div>

      <Container className="relative z-10">
        <div className="max-w-xl">
          <h1 className="text-balance text-5xl font-bold leading-[0.98] tracking-[-0.045em] text-white md:text-7xl">
            Recovery you can check.
          </h1>
          <p className="mt-6 max-w-md text-pretty text-base leading-7 text-white/80 md:text-lg">
            Two chewable tablet formulas in glass bottles. Made with imported Tart Cherry, zero melatonin, and clear per-tablet labels.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="/#range" variant="secondary">
              Explore the range
            </ButtonLink>
            <ButtonLink href="/#science" variant="light">
              See the science
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
