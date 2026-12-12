import Link from "next/link";
import { faqs, sectionEyebrows } from "@/data/site";
import { PlusIcon } from "@/components/ui/icons";
import { Container, Eyebrow } from "@/components/ui/primitives";

export function FaqSection({
  title = "Straight answers before launch",
  items = faqs,
  id = "faq",
}: {
  title?: string;
  items?: readonly { question: string; answer: string }[];
  id?: string;
}) {
  const half = Math.ceil(items.length / 2);
  const leftColumn = items.slice(0, half);
  const rightColumn = items.slice(half);

  function renderColumn(columnItems: readonly { question: string; answer: string }[]) {
    return (
      <div className="flex flex-col gap-3">
        {columnItems.map((item) => (
          <details
            key={item.question}
            className="group overflow-hidden rounded-[4px] border border-white/10 bg-night-raised"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-[14px] font-normal leading-[1.4] text-white marker:hidden md:px-6 md:py-5 md:text-[15px]">
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className="flex h-6 w-6 shrink-0 items-center justify-center text-white/80 transition-transform duration-200 group-open:rotate-45"
              >
                <PlusIcon size={16} />
              </span>
            </summary>
            <p className="m-0 border-t border-white/8 px-5 pb-5 pt-4 text-[14px] font-light leading-[1.6] text-white/75 md:px-6">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    );
  }

  return (
    <section id={id} className="bg-night py-16 text-white md:py-24">
      <Container>
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <Eyebrow light className="mb-4">{sectionEyebrows.faq}</Eyebrow>
          <h2 className="m-0 max-w-[18ch] text-balance text-[clamp(28px,4.5vw,46px)] font-light leading-[1.08] tracking-[-0.03em] text-white">
            {title}
          </h2>
        </div>

        <div className="mx-auto mt-10 grid max-w-[960px] items-start gap-3 md:mt-12 md:grid-cols-2">
          {renderColumn(leftColumn)}
          {renderColumn(rightColumn)}
        </div>

        <div className="mt-10 flex justify-center md:mt-12">
          <Link
            href="/pages/contact"
            className="text-center text-[14px] font-light text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline md:text-[15px]"
          >
            Still have a question? Contact the Oren team directly.
          </Link>
        </div>
      </Container>
    </section>
  );
}
