import Link from "next/link";
import { sectionEyebrows } from "@/data/site";
import { Container, Eyebrow } from "@/components/ui/primitives";

const activeChips = [
  "200mg Tart Cherry",
  "200mg L-Glutamine",
  "40mg Vitamin C",
  "10mg Zinc + 2mg B6",
];

export function SupportingFormula() {
  return (
    <section
      aria-label="Supporting recovery formula"
      className="bg-white py-10 md:py-14"
    >
      <Container>
        <div className="mb-5 md:mb-7">
          <Eyebrow className="mb-4">{sectionEyebrows.supporting}</Eyebrow>
          <h2 className="m-0 text-[clamp(26px,4.5vw,44px)] font-light leading-[1.1] tracking-[-0.03em] text-ink">
            Built for post-training sessions
          </h2>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
          <Link
            href="/products/active-recovery"
            aria-label="Explore Active Recovery"
            className="block w-full overflow-hidden rounded-[4px] bg-mist lg:w-[38%] lg:shrink-0"
          >
            <div className="aspect-[11/10] w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/products/active-recovery-bottle-1024.webp"
                alt="Oren Active Recovery chewable tablets in frosted glass bottle"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </Link>

          <div className="flex flex-1 flex-col justify-center lg:pl-4">
            <span className="inline-flex self-start rounded-[2px] border border-ink/15 px-2.5 py-[4px] text-[12px] font-normal uppercase tracking-[0.06em] text-ink">
              Chewable tablets in glass
            </span>

            <h3 className="m-0 mt-3 text-[22px] font-medium leading-[1.2] tracking-[-0.02em] text-ink md:text-[26px]">
              Active Recovery
            </h3>

            <p className="mt-2 max-w-[46ch] text-[15px] font-light leading-[1.5] text-graphite md:text-[16px]">
              Post-session muscle repair and daily micronutrient support with 200 mg Tart Cherry and 200 mg L-Glutamine per tablet. No shaker or mixing needed.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-1.5 text-[12px] font-normal uppercase tracking-[0.06em]">
              <span className="rounded-[3px] bg-ink px-2.5 py-[7px] text-white">
                30 chewable tablets
              </span>
              <span className="rounded-[3px] bg-ink px-2.5 py-[7px] text-white">
                Glass bottle
              </span>
            </div>

            <ul className="m-0 mt-3 flex flex-wrap gap-1.5 p-0">
              {activeChips.map((chip) => (
                <li
                  key={chip}
                  className="list-none rounded-[3px] bg-mist px-2.5 py-[6px] text-[12px] font-normal uppercase tracking-[0.05em] text-ink"
                >
                  {chip}
                </li>
              ))}
            </ul>

            <div className="mt-5">
              <Link
                href="/products/active-recovery"
                className="inline-flex h-[42px] items-center justify-center rounded-[3px] bg-ink px-7 text-[12px] font-medium uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:bg-ink-hover"
              >
                Explore Active Recovery
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
