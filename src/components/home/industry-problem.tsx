import { industryProblems, sectionEyebrows } from "@/data/site";
import { Container, Eyebrow } from "@/components/ui/primitives";

export function IndustryProblem() {
  return (
    <section
      aria-label="Why we built Oren"
      className="bg-white py-14 md:py-20"
    >
      <Container>
        <div className="mx-auto mb-10 flex max-w-[680px] flex-col items-center text-center md:mb-14">
          <Eyebrow className="mb-4">{sectionEyebrows.problem}</Eyebrow>
          <h2 className="m-0 max-w-[22ch] text-balance text-[clamp(28px,4.5vw,48px)] font-light leading-[1.08] tracking-[-0.03em] text-ink">
            Most recovery products hide the numbers
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {industryProblems.map((item) => (
            <article
              key={item.title}
              className="flex flex-col border border-silver bg-white p-6 md:p-9"
            >
              <h3 className="m-0 text-[22px] font-normal leading-[1.15] tracking-[-0.02em] text-ink md:text-[24px]">
                {item.title}
              </h3>

              <p className="mt-3.5 max-w-[48ch] text-[15px] font-light leading-[1.55] text-ink-body">
                {item.copy}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
