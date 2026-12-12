import Link from "next/link";
import { interventionBenefits, sectionEyebrows } from "@/data/site";
import { Container, Eyebrow } from "@/components/ui/primitives";

const bottleCallouts = [
  {
    handle: "night-recovery",
    name: "Night Recovery Capsule",
    role: "Evening wind-down",
    spec: "150mg Magnesium, zero melatonin",
  },
  {
    handle: "active-recovery",
    name: "Active Recovery",
    role: "Post-session repair",
    spec: "200mg Tart Cherry, 200mg L-Glutamine",
  },
];

export function InterventionSection() {
  return (
    <section
      aria-label="Restoring daily balance"
      className="bg-white py-14 md:py-20"
    >
      <Container>
        <div className="mx-auto flex max-w-[820px] flex-col items-center text-center">
          <Eyebrow className="mb-4">{sectionEyebrows.intervention}</Eyebrow>
          <h2 className="m-0 max-w-[22ch] text-balance text-[clamp(28px,4.5vw,48px)] font-light leading-[1.08] tracking-[-0.03em] text-ink">
            Rest after dark. Repair after training.
          </h2>

          <div className="mt-8 w-full max-w-[680px] overflow-hidden rounded-[6px] bg-mist md:mt-10">
            <div className="aspect-[16/10] w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero/hero-dual-bottles-1280.webp"
                alt="Oren Night Recovery Capsule and Active Recovery frosted glass bottles side by side"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="mt-5 grid w-full max-w-[620px] grid-cols-2 gap-6 md:gap-10">
            {bottleCallouts.map((item) => (
              <Link
                key={item.handle}
                href={`/products/${item.handle}`}
                className="group flex flex-col items-center text-center"
              >
                <p className="m-0 text-[13px] font-medium text-ink group-hover:opacity-70">
                  {item.name}
                </p>
                <p className="m-0 mt-1 text-[13px] font-light text-ink">
                  {item.role}
                </p>
                <p className="m-0 mt-0.5 text-[12px] font-normal text-graphite">
                  {item.spec}
                </p>
              </Link>
            ))}
          </div>

          <div aria-hidden="true" className="mt-12 h-px w-full max-w-[760px] bg-line" />

          <div className="mt-10 grid w-full max-w-[760px] grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3 md:gap-x-10">
            {interventionBenefits.map((benefit) => (
              <div key={benefit.title} className="flex flex-col items-center">
                <p className="m-0 text-[17px] font-light leading-[1.2] tracking-[-0.02em] text-ink md:text-[20px]">
                  {benefit.title}
                </p>
                <p className="m-0 mt-1.5 text-[12px] font-normal leading-[1.45] text-graphite">
                  {benefit.detail}
                </p>
              </div>
            ))}
          </div>

          <p className="m-0 mt-10 text-[13px] font-light text-graphite">
            Every milligram declared per tablet. Zero proprietary blends.
          </p>

          <div className="mt-5">
            <Link
              href="/collections/all-products"
              className="inline-flex h-[42px] items-center justify-center rounded-[3px] bg-ink px-8 text-[12px] font-medium uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-ink-hover"
            >
              Explore both formulas
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
