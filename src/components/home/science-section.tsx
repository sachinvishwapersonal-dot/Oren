import { scienceCards } from "@/data/site";
import { Container, SectionHeading } from "@/components/ui/primitives";

export function ScienceSection() {
  return (
    <section id="science" className="bg-[var(--color-paper)] py-20 md:py-28">
      <Container>
        <SectionHeading
          title="The science behind both bottles."
          copy="Simple explanations of what each active ingredient does for stress and recovery."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {scienceCards.map((card) => (
            <article
              key={card.id}
              className="flex flex-col justify-between border border-[var(--color-line)] bg-white p-6"
            >
              <div>
                <div className="flex aspect-square items-center justify-center bg-white p-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.illustration}
                    alt={card.alt}
                    loading="lazy"
                    className="h-full max-h-44 w-full object-contain mix-blend-multiply"
                  />
                </div>
                <p className="mt-4 text-xs font-semibold text-[var(--color-signal)]">
                  {card.dose}
                </p>
                <h3 className="mt-2 text-xl font-bold leading-snug tracking-[-0.03em] text-[var(--color-ink)]">
                  {card.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-[var(--color-graphite)]">
                {card.copy}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
