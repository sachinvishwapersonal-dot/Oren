import Link from "next/link";
import { sectionEyebrows } from "@/data/site";
import { Container, Eyebrow } from "@/components/ui/primitives";

export function ClosingCta() {
  return (
    <section id="start-here" className="bg-white py-16 md:py-24">
      <Container>
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <Eyebrow className="mb-4">{sectionEyebrows.closing}</Eyebrow>
          <h2 className="m-0 text-balance text-[clamp(30px,5vw,52px)] font-light leading-[1.08] tracking-[-0.03em] text-ink">
            Know what you are taking.
          </h2>

          <p className="mt-4 max-w-[48ch] text-[15px] font-light leading-[1.55] text-graphite md:text-[17px]">
            Night Recovery Capsule for calm evenings. Active Recovery for post-training sessions. Both in 30-tablet glass bottles.
          </p>

          <div className="mt-7">
            <Link
              href="/collections/all-products"
              className="inline-flex h-[44px] items-center justify-center rounded-[3px] bg-ink px-8 text-[12px] font-medium uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-ink-hover"
            >
              Explore the range
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
