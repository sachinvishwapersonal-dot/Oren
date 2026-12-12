import Link from "next/link";
import { scienceCards } from "@/data/site";
import { Container } from "@/components/ui/primitives";

const cardMeta = [
  {
    kicker: "Muscle stress",
    doseShort: "100-200mg",
    headline: "Polyphenol support after hard sessions.",
  },
  {
    kicker: "Muscle & nerve",
    doseShort: "150mg",
    headline: "Gentle chelated magnesium for evening ease.",
  },
  {
    kicker: "Stress response",
    doseShort: "150mg",
    headline: "Calm focus before sleep, without melatonin.",
  },
  {
    kicker: "Cellular repair",
    doseShort: "252mg",
    headline: "Amino acid and active cofactor blend.",
  },
];

export function ScienceSection() {
  return (
    <section id="science" className="bg-white py-14 md:py-20">
      <Container>
        <div className="mb-8 md:mb-10">
          <h2 className="m-0 text-[clamp(26px,4.5vw,44px)] font-light leading-[1.1] tracking-[-0.03em] text-[#111111]">
            The science behind Oren
          </h2>
          <p className="m-0 mt-2.5 text-[14px] font-light text-[#666666] md:text-[15px]">
            Our formulas are specific, for clear reasons.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {scienceCards.map((card, index) => {
            const meta = cardMeta[index] ?? {
              kicker: "Active ingredient",
              doseShort: card.dose,
              headline: card.title,
            };

            return (
              <article
                key={card.id}
                className="flex flex-col overflow-hidden rounded-[14px] border border-[#E5E5E5] bg-white"
              >
                <div className="flex aspect-[16/11] items-center justify-center bg-[#FAFAFA] p-5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.illustration}
                    alt={card.alt}
                    loading="lazy"
                    className="h-full max-h-[148px] w-full object-contain mix-blend-multiply"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-2.5 flex items-baseline justify-between gap-2">
                    <span className="text-[11px] font-normal uppercase tracking-[0.08em] text-[#757575]">
                      {meta.kicker}
                    </span>
                    <span className="whitespace-nowrap text-[16px] font-light tracking-[-0.02em] text-[#111111]">
                      {meta.doseShort}
                    </span>
                  </div>

                  <h3 className="m-0 text-[15px] font-medium leading-[1.3] tracking-[-0.01em] text-[#111111]">
                    {meta.headline}
                  </h3>

                  <p className="m-0 mt-1 text-[12px] font-normal text-[#666666]">
                    {card.title}
                  </p>

                  <p className="mt-3 text-[13px] font-light leading-[1.55] text-[#555555]">
                    {card.copy}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8">
          <Link
            href="/collections/all-products"
            className="inline-flex h-[42px] items-center justify-center rounded-[3px] bg-[#111111] px-7 text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-[#2A2A2A]"
          >
            View full labels
          </Link>
        </div>
      </Container>
    </section>
  );
}
