import Link from "next/link";
import { ArrowIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/primitives";

export function StoryFeature() {
  return (
    <section
      aria-label="About Oren recovery"
      className="bg-white py-12 md:py-18"
    >
      <Container>
        <div className="mx-auto max-w-[1040px] text-center">
          <h2 className="m-0 text-balance text-[clamp(26px,4.5vw,44px)] font-light leading-[1.1] tracking-[-0.03em] text-[#111111]">
            Built to sit beside your fitness watch
          </h2>

          <p className="mx-auto mt-3 max-w-[48ch] text-[14px] font-light leading-[1.55] text-[#666666] md:text-[15px]">
            You track your training and sleep every day. Your recovery bottles should be just as clean, portable, and easy to check.
          </p>

          <Link
            href="/pages/about-us"
            aria-label="Read the Oren story"
            className="group relative mt-8 block aspect-video w-full overflow-hidden rounded-[8px] bg-[#111111] md:mt-10"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/lifestyle/active-lifestyle.jpg"
              alt="Oren Active Recovery glass bottle beside a training pouch and sports watch"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.52)_0%,rgba(0,0,0,0.12)_45%,rgba(0,0,0,0)_100%)]"
            />
            <span className="absolute bottom-6 left-1/2 inline-flex h-[42px] -translate-x-1/2 items-center gap-2 rounded-full bg-white px-6 text-[11px] font-medium uppercase tracking-[0.12em] text-[#111111] transition-opacity duration-200 group-hover:opacity-90 md:bottom-8">
              <span>About Oren</span>
              <ArrowIcon size={14} />
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
