import Link from "next/link";
import { Container } from "@/components/ui/primitives";

export function ClosingCta() {
  return (
    <section id="start-here" className="bg-white py-16 md:py-24">
      <Container>
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <h2 className="m-0 text-balance text-[clamp(30px,5vw,52px)] font-light leading-[1.08] tracking-[-0.03em] text-[#111111]">
            Recovery, done right.
          </h2>

          <p className="mt-4 max-w-[48ch] text-[15px] font-light leading-[1.55] text-[#666666] md:text-[17px]">
            Night Recovery Capsule for calm evenings. Active Recovery for post-training sessions. Both in 30-tablet glass bottles.
          </p>

          <div className="mt-7">
            <Link
              href="/collections/all-products"
              className="inline-flex h-[44px] items-center justify-center rounded-[3px] bg-[#111111] px-8 text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-[#2A2A2A]"
            >
              Explore the range
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
