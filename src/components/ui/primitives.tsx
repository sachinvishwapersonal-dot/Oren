import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-[1425px] px-5 md:px-10 ${className}`}>{children}</div>;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  ...props
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "light";
  className?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "children" | "className">) {
  const variants = {
    primary:
      "bg-[var(--color-signal)] text-white hover:bg-[var(--color-ink)]",
    secondary:
      "bg-white text-[var(--color-ink)] hover:bg-[var(--color-silver)]",
    outline:
      "border border-[var(--color-ink)] bg-transparent text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-white",
    light:
      "border border-white/35 bg-transparent text-white hover:border-white hover:bg-white hover:text-[var(--color-ink)]",
  };

  return (
    <Link
      href={href}
      className={`button-shape inline-flex min-h-12 items-center justify-center px-6 py-3 text-sm font-semibold transition-colors duration-200 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}

export function Eyebrow({
  children,
  light = false,
  className = "",
}: {
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  // Section marker: solid square + JetBrains Mono uppercase label (Brand Guidelines v0.1 §4).
  return (
    <p
      className={`m-0 inline-flex items-center gap-2 font-mono text-[12px] font-medium uppercase leading-none tracking-[0.12em] ${
        light ? "text-white/75" : "text-[var(--color-ink)]"
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-[7px] w-[7px] shrink-0 rounded-[1.5px] ${light ? "bg-white" : "bg-[var(--color-ink)]"}`}
      />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  copy,
  light = false,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  copy?: string;
  light?: boolean;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow ? <Eyebrow light={light}>{eyebrow}</Eyebrow> : null}
      <h2
        className={`${eyebrow ? "mt-4 " : ""}text-balance text-3xl font-light leading-[1.08] tracking-[-0.03em] md:text-5xl ${
          light ? "text-white" : "text-[var(--color-ink)]"
        }`}
      >
        {title}
      </h2>
      {copy ? (
        <p
          className={`mt-6 max-w-2xl text-pretty text-base leading-7 ${
            align === "center" ? "mx-auto" : ""
          } ${light ? "text-white/70" : "text-[var(--color-graphite)]"}`}
        >
          {copy}
        </p>
      ) : null}
    </div>
  );
}

export function Badge({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "dark" | "signal";
}) {
  const tones = {
    light: "border-[var(--color-line)] bg-white/70 text-[var(--color-ink)]",
    dark: "border-white/20 bg-white/10 text-white",
    signal: "border-transparent bg-[var(--color-signal)] text-white",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[12px] font-medium tracking-wide ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
