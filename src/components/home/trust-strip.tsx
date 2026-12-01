import { trustPoints } from "@/data/site";
import {
  BottleIcon,
  CherryIcon,
  FlaskIcon,
  MoonIcon,
  ShieldCheckIcon,
} from "@/components/ui/icons";
import { Container } from "@/components/ui/primitives";

const icons = [CherryIcon, MoonIcon, ShieldCheckIcon, BottleIcon, FlaskIcon];

export function TrustStrip({ light = false }: { light?: boolean }) {
  return (
    <section
      className={`border-y py-8 ${
        light
          ? "border-white/10 bg-[var(--color-ink)]"
          : "border-[var(--color-line)] bg-white"
      }`}
    >
      <Container>
        <div className="grid grid-cols-2 gap-y-6 md:grid-cols-3 lg:grid-cols-5">
          {trustPoints.map((point, index) => {
            const Icon = icons[index] ?? ShieldCheckIcon;
            return (
              <div
                key={point.title}
                className="flex items-center gap-3 px-2 md:justify-center"
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center border ${
                    light
                      ? "border-white/15 bg-white/5 text-white"
                      : "border-[var(--color-line)] bg-[var(--color-mist)] text-[var(--color-ink)]"
                  }`}
                >
                  <Icon size={16} />
                </span>
                <div>
                  <p
                    className={`text-xs font-semibold ${
                      light ? "text-white" : "text-[var(--color-ink)]"
                    }`}
                  >
                    {point.title}
                  </p>
                  <p
                    className={`mt-0.5 text-xs ${
                      light ? "text-white/65" : "text-[var(--color-graphite)]"
                    }`}
                  >
                    {point.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
