"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { homeSectionsData } from "@/data/home";
import { stockPhotos } from "@/data/stockPhotos";
import { siteConfig } from "@/data/site";
import {
  useReducedMotionPreference,
  useViewportTier,
} from "@/lib/useMediaPreferences";

gsap.registerPlugin(ScrollTrigger);

const CARD_TONES = [
  "bg-ivory-soft border-gold/45",
  "bg-white border-plum/15",
  "bg-ivory-soft border-gold/45",
  "bg-plum text-ivory border-gold/40",
] as const;

export function WhyHenSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stackContainerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const shouldReduceMotion = useReducedMotionPreference();
  const viewportTier = useViewportTier();
  const isMobile = viewportTier === "mobile";

  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardRefs.current.filter(
      (el): el is HTMLDivElement => el !== null
    );
    if (!section || cards.length < 2) return;

    // Reset inline transforms cleanly when reduced motion is preferred.
    if (shouldReduceMotion) {
      gsap.set(cards, { clearProps: "transform" });
      return;
    }

    const ctx = gsap.context(() => {
      cards.forEach((card, index) => {
        const nextCard = cards[index + 1];
        if (!nextCard) return;

        gsap.to(card, {
          scale: isMobile ? 0.97 : 0.93,
          y: isMobile ? -4 : -10,
          transformOrigin: "center top",
          ease: "none",
          scrollTrigger: {
            trigger: nextCard,
            start: isMobile ? "top 72%" : "top 68%",
            end: isMobile ? "top 24%" : "top 22%",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion, isMobile]);

  const stickyStepPx = isMobile ? 10 : 18;
  const stickyBasePx = isMobile ? 78 : 104;

  return (
    <section
      ref={sectionRef}
      id="why-hen"
      aria-labelledby="why-hen-heading"
      className="relative bg-blush py-16 text-plum sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Editorial Column */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-plum/70">
              Why HEN Salon
            </p>
            <h2
              id="why-hen-heading"
              className="mt-3 font-display text-3xl font-medium tracking-tight text-plum sm:text-4xl"
            >
              Thoughtful Craft Across Hair, Lashes, Nails & Colour
            </h2>

            <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-[2rem] border border-plum/15 shadow-xl sm:aspect-[4/3] lg:aspect-[4/5]">
              <Image
                src={stockPhotos.hairStyling.src}
                alt={stockPhotos.hairStyling.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-ivory">
                <p className="text-[11px] uppercase tracking-[0.2em] text-gold">
                  {siteConfig.fullBrandName}
                </p>
                <p className="mt-1 font-display text-xl">
                  {siteConfig.tagline}
                </p>
              </div>
            </div>

            <div className="mt-7 hidden flex-wrap gap-3 lg:flex">
              <Link
                href="/about"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-plum px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-plum-soft"
              >
                <span>About HEN Salon</span>
                <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-plum/25 bg-ivory/80 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-plum transition-colors hover:bg-ivory"
              >
                Browse All Services
              </Link>
            </div>
          </div>

          {/* Right Scroll-Layering Stacked Cards */}
          <div ref={stackContainerRef} className="lg:col-span-7">
            <div className="flex flex-col gap-5 sm:gap-7">
              {homeSectionsData.whyHen.map((pillar, index) => {
                const isPlumCard = index === homeSectionsData.whyHen.length - 1;
                const stickyTop = shouldReduceMotion
                  ? undefined
                  : `${stickyBasePx + index * stickyStepPx}px`;

                return (
                  <div
                    key={pillar.title}
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    style={{
                      position: shouldReduceMotion ? "relative" : "sticky",
                      top: stickyTop,
                      zIndex: index + 1,
                    }}
                    className={`rounded-3xl border p-6 shadow-[0_18px_40px_-16px_rgba(42,21,32,0.22)] will-change-transform sm:p-8 ${
                      CARD_TONES[index % CARD_TONES.length]
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-full font-display text-base font-semibold ${
                          isPlumCard
                            ? "border border-gold/40 bg-plum-soft text-gold"
                            : "bg-blush text-plum"
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <span
                        className={`text-xs font-semibold uppercase tracking-[0.18em] ${
                          isPlumCard ? "text-gold/85" : "text-plum/55"
                        }`}
                      >
                        HEN Pillar · 0{index + 1} / 0{homeSectionsData.whyHen.length}
                      </span>
                    </div>

                    <h3
                      className={`mt-5 font-display text-2xl font-medium tracking-tight sm:text-3xl ${
                        isPlumCard ? "text-ivory" : "text-plum"
                      }`}
                    >
                      {pillar.title}
                    </h3>
                    <p
                      className={`mt-3 text-base leading-relaxed ${
                        isPlumCard ? "text-ivory/90" : "text-plum/85"
                      }`}
                    >
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Mobile & Tablet CTAs placed cleanly after the stack */}
            <div className="mt-8 flex flex-wrap gap-3 lg:hidden">
              <Link
                href="/about"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-plum px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-plum-soft sm:flex-initial"
              >
                <span>About HEN Salon</span>
                <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-full border border-plum/25 bg-ivory/80 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-plum transition-colors hover:bg-ivory sm:flex-initial"
              >
                Browse All Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
