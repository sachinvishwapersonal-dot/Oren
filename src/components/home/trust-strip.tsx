import { trustPoints } from "@/data/site";
import {
  BottleIcon,
  CherryIcon,
  MoonIcon,
  ShieldCheckIcon,
  TabletIcon,
} from "@/components/ui/icons";
import { Container } from "@/components/ui/primitives";

const icons = [CherryIcon, MoonIcon, ShieldCheckIcon, BottleIcon, TabletIcon];

export function TrustStrip() {
  return (
    <section aria-label="Oren standards" className="bg-white py-2 md:py-4">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-5">
          {trustPoints.map((point, index) => {
            const Icon = icons[index] ?? ShieldCheckIcon;
            const isLastOdd = index === trustPoints.length - 1;
            return (
              <div
                key={point.title}
                className={`flex flex-col items-center justify-center gap-1.5 px-3 py-4 text-center md:gap-2.5 md:px-5 md:py-7 ${
                  index % 2 === 1 && !isLastOdd
                    ? "border-l border-[#DEDEDE]"
                    : ""
                } ${index >= 2 ? "border-t border-[#DEDEDE] md:border-t-0" : ""} ${
                  index >= 1 ? "md:border-l md:border-[#DEDEDE]" : ""
                } ${isLastOdd ? "col-span-2 md:col-span-1" : ""}`}
              >
                <span className="flex h-6 w-6 items-center justify-center text-[#111111] md:h-7 md:w-7">
                  <Icon size={24} />
                </span>
                <p className="m-0 text-[10.5px] font-normal uppercase leading-[1.3] tracking-[0.05em] text-[#111111] md:text-[12px]">
                  {point.title}
                </p>
                <p className="m-0 max-w-[26ch] text-[11.5px] font-light leading-[1.5] text-[#757575] md:max-w-[30ch] md:text-[13px]">
                  {point.detail}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
