"use client";

import { useRef, useState } from "react";
import { sectionEyebrows } from "@/data/site";
import { Container, Eyebrow } from "@/components/ui/primitives";

const ritualCards = [
  {
    src: "/images/lifestyle/lifestyle-recovery-640.webp",
    alt: "Oren Night Recovery Capsule glass bottle on a bedside table next to a sports watch",
    kicker: "Evening routine",
    label: "Night Recovery Capsule",
  },
  {
    src: "/images/lifestyle/active-lifestyle-640.webp",
    alt: "Oren Active Recovery glass bottle beside a training bag and fitness watch",
    kicker: "Post-training",
    label: "Active Recovery",
  },
  {
    src: "/images/hero/hero-dual-bottles-640.webp",
    alt: "Both Oren frosted glass bottles for evening and post-training recovery",
    kicker: "Two-formula range",
    position: "object-[72%_50%]",
    label: "Glass bottled",
  },
  {
    src: "/images/products/night-recovery-bottle-640.webp",
    alt: "Night Recovery Capsule chewable tablets in frosted glass bottle",
    kicker: "Zero melatonin",
    label: "Imported Tart Cherry",
  },
  {
    src: "/images/products/active-recovery-bottle-640.webp",
    alt: "Active Recovery chewable tablets in frosted glass bottle",
    kicker: "Chewable tablets",
    label: "No shaker needed",
  },
  {
    src: "/images/hero/hero-desktop-640.webp",
    alt: "Oren recovery tablets arranged for daily training and rest",
    kicker: "Clear per-tablet doses",
    label: "Nothing hidden",
  },
];

export function LifestyleStrip() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ active: false, startX: 0, startScrollLeft: 0 });

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    const el = scrollerRef.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: event.clientX,
      startScrollLeft: el.scrollLeft,
    };
    setIsDragging(true);
    el.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!dragState.current.active) return;
    const el = scrollerRef.current;
    if (!el) return;
    const dx = event.clientX - dragState.current.startX;
    el.scrollLeft = dragState.current.startScrollLeft - dx;
  }

  function onPointerUp(event: React.PointerEvent<HTMLDivElement>) {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    setIsDragging(false);
    const el = scrollerRef.current;
    if (el && el.hasPointerCapture(event.pointerId)) {
      el.releasePointerCapture(event.pointerId);
    }
  }

  return (
    <section
      aria-label="Daily recovery ritual"
      className="bg-white pb-10 pt-10 md:pb-14 md:pt-14"
    >
      <Container>
        <div className="border-t border-ink/75 pt-8 md:pt-10">
          <Eyebrow className="mb-6 md:mb-7">{sectionEyebrows.ritual}</Eyebrow>
          <div
            ref={scrollerRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            className={`no-scrollbar overflow-x-auto select-none ${
              isDragging ? "cursor-grabbing" : "cursor-grab snap-x snap-mandatory"
            }`}
            style={{ touchAction: "pan-y" }}
          >
            <div className="flex w-max gap-[12px] md:gap-[22px]">
              {ritualCards.map((card) => (
                <article
                  key={card.label}
                  className="relative aspect-[9/16] w-[62vw] max-w-[260px] shrink-0 snap-start overflow-hidden rounded-[10px] bg-mist md:w-[256px]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.src}
                    alt={card.alt}
                    loading="lazy"
                    draggable={false}
                    className={`pointer-events-none h-full w-full object-cover ${card.position ?? ""}`}
                  />
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
