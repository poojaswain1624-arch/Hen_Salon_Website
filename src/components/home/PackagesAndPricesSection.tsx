"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, Keyboard, A11y } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import { ArrowRight, Sparkles } from "lucide-react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import { homeSectionsData } from "@/data/home";
import { siteConfig } from "@/data/site";
import { StudioVideoPlayer } from "@/components/media/StudioVideoPlayer";
import {
  useFinePointer,
  useIsClient,
  useReducedMotionPreference,
  useViewportTier,
} from "@/lib/useMediaPreferences";

function InteractiveLuxuryCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotionPreference();
  const isFinePointer = useFinePointer();
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.6 };
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-5, 5]),
    springConfig
  );
  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [5, -5]),
    springConfig
  );

  const allowHoverTilt = !shouldReduceMotion && isFinePointer;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!allowHoverTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      style={
        allowHoverTilt
          ? {
              perspective: 950,
              transformStyle: "preserve-3d",
              rotateX,
              rotateY,
            }
          : undefined
      }
      whileHover={allowHoverTilt ? { y: -5 } : undefined}
      onPointerEnter={() => {
        if (allowHoverTilt) setHovered(true);
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative h-full overflow-hidden rounded-3xl border border-gold/45 shadow-[0_14px_34px_-14px_rgba(42,21,32,0.14),0_4px_14px_-4px_rgba(227,192,141,0.3)] transition-shadow duration-300 ${
        allowHoverTilt
          ? "hover:border-gold/80 hover:shadow-[0_22px_44px_-14px_rgba(42,21,32,0.2),0_8px_20px_-4px_rgba(227,192,141,0.38)]"
          : ""
      } ${className}`}
    >
      {allowHoverTilt && (
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={
            hovered
              ? { x: ["-130%", "140%"], opacity: [0, 0.5, 0] }
              : { x: "-130%", opacity: 0 }
          }
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/65 to-transparent"
        />
      )}
      {children}
    </motion.div>
  );
}

const PRICING_ITEMS = homeSectionsData.indicativePricing;
// Duplicate the 4 items once so looping centered coverflow always flanks the centre card cleanly without side gaps.
const COVERFLOW_SLIDES = [...PRICING_ITEMS, ...PRICING_ITEMS].map(
  (item, idx) => ({
    ...item,
    slideKey: `${item.service}-${idx}`,
    logicalIndex: idx % PRICING_ITEMS.length,
  })
);

export function PackagesAndPricesSection() {
  const isClient = useIsClient();
  const shouldReduceMotion = useReducedMotionPreference();
  const viewportTier = useViewportTier();
  const isMobile = viewportTier === "mobile";
  const isTablet = viewportTier === "tablet";

  const swiperRef = useRef<SwiperInstance | null>(null);
  const [activeLogicalIndex, setActiveLogicalIndex] = useState(0);

  const coverflowConfig = isMobile
    ? {
        rotate: 8,
        stretch: 0,
        depth: 45,
        modifier: 1,
        slideShadows: false,
      }
    : isTablet
      ? {
          rotate: 20,
          stretch: -8,
          depth: 110,
          modifier: 1,
          slideShadows: false,
        }
      : {
          rotate: 26,
          stretch: -10,
          depth: 130,
          modifier: 1,
          slideShadows: false,
        };

  return (
    <section
      id="packages-and-prices"
      aria-labelledby="packages-heading"
      className="relative overflow-hidden bg-ivory py-12 text-plum sm:py-16"
    >
      {/* Subtle decorative blush glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -left-20 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(238,216,213,0.8)_0%,rgba(238,216,213,0)_70%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-5rem] bottom-8 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(238,216,213,0.75)_0%,rgba(227,192,141,0.16)_48%,rgba(238,216,213,0)_72%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading on the left, Explore Packages button on the right */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-plum/70">
              Indicative Pricing & Curated Packages
            </p>
            <h2
              id="packages-heading"
              className="mt-3 font-display text-3xl font-medium tracking-tight text-plum sm:text-4xl"
            >
              Transparent Starting Prices & Tailored Combinations
            </h2>
            <p className="mt-3 text-base leading-relaxed text-plum/85">
              {siteConfig.pricingDisclaimer}
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/packages"
              className="group inline-flex min-h-[46px] items-center gap-2 self-start rounded-full border border-plum/30 bg-ivory-soft/90 px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-plum shadow-sm transition-colors hover:border-plum hover:bg-plum hover:text-ivory"
            >
              <span>Explore Packages</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 md:group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Studio Film on the Left + Automated Pricing & Packages Coverflow on the Right */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <StudioVideoPlayer />
          </div>

          <div className="min-w-0 lg:col-span-6">
            {!isClient ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {PRICING_ITEMS.map((item, idx) => (
                  <div
                    key={item.service}
                    className="rounded-3xl border border-gold/45 bg-ivory-soft/95 p-5 shadow-sm"
                  >
                    <Link
                      href={item.href}
                      className="flex h-full min-h-[190px] flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-plum/65">
                            {item.category}
                          </p>
                          <span className="rounded-full bg-blush px-2.5 py-0.5 text-xs font-semibold text-plum/80">
                            0{idx + 1}
                          </span>
                        </div>
                        <h3 className="mt-2.5 font-display text-xl font-medium text-plum">
                          {item.service}
                        </h3>
                        <p className="mt-2 font-display text-2xl font-semibold text-plum">
                          {item.price}
                        </p>
                      </div>
                      <div className="mt-4 border-t border-gold/35 pt-3">
                        <p className="text-sm leading-relaxed text-plum/85">
                          {item.note}
                        </p>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div
                className="relative overflow-hidden py-3"
                onTouchStart={() => {
                  if (!shouldReduceMotion) {
                    swiperRef.current?.autoplay?.pause();
                  }
                }}
                onTouchEnd={() => {
                  if (!shouldReduceMotion) {
                    swiperRef.current?.autoplay?.resume();
                  }
                }}
                onMouseEnter={() => {
                  if (!isMobile && !shouldReduceMotion) {
                    swiperRef.current?.autoplay?.pause();
                  }
                }}
                onMouseLeave={() => {
                  if (!isMobile && !shouldReduceMotion) {
                    swiperRef.current?.autoplay?.resume();
                  }
                }}
              >
                {/* Soft edge fade masks so side cards blend gently beside the video on desktop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-8 bg-gradient-to-r from-ivory to-transparent lg:block"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-8 bg-gradient-to-l from-ivory to-transparent lg:block"
                />

                <Swiper
                  key={`${viewportTier}-${shouldReduceMotion ? "rm" : "full"}`}
                  modules={[EffectCoverflow, Autoplay, Keyboard, A11y]}
                  effect="coverflow"
                  grabCursor
                  centeredSlides
                  loop
                  speed={shouldReduceMotion ? 0 : 850}
                  slidesPerView={isMobile ? 1 : "auto"}
                  spaceBetween={isMobile ? 16 : 20}
                  coverflowEffect={coverflowConfig}
                  autoplay={
                    shouldReduceMotion
                      ? false
                      : {
                          delay: 3200,
                          disableOnInteraction: false,
                          pauseOnMouseEnter: true,
                        }
                  }
                  keyboard={{ enabled: true }}
                  a11y={{
                    prevSlideMessage: "Previous starting price",
                    nextSlideMessage: "Next starting price",
                  }}
                  onSwiper={(swiper) => {
                    swiperRef.current = swiper;
                  }}
                  onSlideChange={(swiper) => {
                    setActiveLogicalIndex(
                      swiper.realIndex % PRICING_ITEMS.length
                    );
                  }}
                  className="py-3"
                >
                  {COVERFLOW_SLIDES.map((item, slideIdx) => {
                    const isFocused =
                      activeLogicalIndex === item.logicalIndex &&
                      slideIdx === activeLogicalIndex;

                    return (
                      <SwiperSlide
                        key={item.slideKey}
                        className="!h-auto w-full md:!w-[310px] lg:!w-[260px] xl:!w-[280px]"
                      >
                        {({ isActive }) => (
                          <div
                            className={`h-full rounded-3xl border bg-ivory-soft/95 p-5 transition-all duration-300 sm:p-6 ${
                              isActive || isFocused
                                ? "border-gold shadow-[0_20px_42px_-14px_rgba(42,21,32,0.22),0_6px_18px_-6px_rgba(227,192,141,0.42)]"
                                : "border-gold/35 opacity-90 shadow-[0_10px_24px_-14px_rgba(42,21,32,0.14)]"
                            }`}
                          >
                            <Link
                              href={item.href}
                              className="flex h-full min-h-[225px] flex-col justify-between"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2">
                                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-plum/65">
                                    {item.category}
                                  </p>
                                  <span
                                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors ${
                                      isActive
                                        ? "bg-plum text-gold"
                                        : "bg-blush text-plum/80"
                                    }`}
                                  >
                                    0{item.logicalIndex + 1}
                                  </span>
                                </div>
                                <h3 className="mt-2.5 font-display text-xl font-medium text-plum sm:text-2xl">
                                  {item.service}
                                </h3>
                                <p className="mt-2.5 font-display text-2xl font-semibold text-plum sm:text-3xl">
                                  {item.price}
                                </p>
                              </div>

                              <div className="mt-4 border-t border-gold/35 pt-3.5">
                                <p className="text-sm leading-relaxed text-plum/85">
                                  {item.note}
                                </p>
                                <span className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-plum">
                                  <span>Explore Service</span>
                                  <ArrowRight
                                    className="h-3.5 w-3.5 text-plum"
                                    aria-hidden="true"
                                  />
                                </span>
                              </div>
                            </Link>
                          </div>
                        )}
                      </SwiperSlide>
                    );
                  })}
                </Swiper>
              </div>
            )}
          </div>
        </div>

        {/* Three package cards: 3 cols on desktop, stacked on tablet and mobile */}
        <div
          className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3"
          style={{ perspective: 1100 }}
        >
          {homeSectionsData.packageThemes.map((pkg) => (
            <div key={pkg.title}>
              <InteractiveLuxuryCard>
                <div className="relative z-20 flex h-full flex-col justify-between bg-white/90 p-7 backdrop-blur-sm">
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-blush px-3.5 py-1.5 text-sm font-medium text-plum">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{pkg.audience}</span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-medium text-plum">
                      {pkg.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-plum/85">
                      {pkg.summary}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-gold/30 pt-4 text-sm text-plum/85">
                      {pkg.includes.map((inc) => (
                        <li key={inc} className="flex items-center gap-2.5">
                          <span className="h-2 w-2 shrink-0 rounded-full bg-gold" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <Link
                      href={`/book?service=${encodeURIComponent(pkg.bookValue)}`}
                      className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-plum px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-ivory transition-colors hover:bg-plum-soft"
                    >
                      <span>Book Consultation</span>
                      <ArrowRight
                        className="h-4 w-4 text-gold transition-transform duration-200 md:group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </InteractiveLuxuryCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
