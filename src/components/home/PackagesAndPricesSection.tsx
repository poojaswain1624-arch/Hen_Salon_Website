"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, Keyboard, A11y } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import { Sparkles } from "lucide-react";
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
      className={`relative h-full overflow-hidden rounded-3xl border border-gold/80 shadow-[0_14px_34px_-14px_rgba(75,54,64,0.12)] transition-shadow duration-300 ${
        allowHoverTilt
          ? "hover:border-mauve/65 hover:shadow-[0_22px_44px_-14px_rgba(75,54,64,0.18)]"
          : ""
      } ${className}`}
    >
      {allowHoverTilt && (
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={
            hovered
              ? { x: ["-130%", "140%"], opacity: [0, 0.45, 0] }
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
const COVERFLOW_SLIDES = [...PRICING_ITEMS, ...PRICING_ITEMS].map(
  (item, idx) => ({
    ...item,
    slideKey: `${item.service}-${idx}`,
    logicalIndex: idx % PRICING_ITEMS.length,
  })
);

function renderFormattedPrice(priceText: string) {
  const hasFrom = priceText.toLowerCase().startsWith("from ");
  const numericPart = hasFrom ? priceText.slice(5) : priceText;
  return (
    <p className="hen-price mt-2.5 flex items-baseline gap-1.5 text-2xl text-mauve sm:text-[1.75rem]">
      {hasFrom && (
        <span className="font-sans text-sm font-medium text-plum">From</span>
      )}
      <span>{numericPart}</span>
    </p>
  );
}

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
      {/* Subtle Petal Tint glows behind cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -left-20 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(244,228,234,0.85)_0%,rgba(244,228,234,0)_70%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-5rem] bottom-8 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(244,228,234,0.8)_0%,rgba(216,195,165,0.18)_48%,rgba(244,228,234,0)_72%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading on the left, Explore Packages CTA on the right */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-mauve">
              Indicative Pricing
            </p>
            <h2
              id="packages-heading"
              className="mt-3 font-display text-[clamp(1.625rem,1.3rem+1.4vw,2.25rem)] font-medium leading-[1.15] text-plum"
            >
              Transparent Starting Prices & Tailored{" "}
              <span className="italic text-mauve">Combinations</span>
            </h2>
            <p className="mt-3 text-base leading-[1.65] text-plum">
              {siteConfig.pricingDisclaimer}
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/packages"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] border border-mauve bg-white px-6 text-base font-semibold tracking-[0.02em] text-mauve transition-colors hover:bg-mauve hover:text-ivory"
            >
              Explore Packages
            </Link>
          </div>
        </div>

        {/* Studio Film on the Left + Automated Pricing Coverflow on the Right */}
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
                    className="rounded-3xl border border-gold/80 bg-blush p-5 shadow-sm"
                  >
                    <Link
                      href={item.href}
                      className="flex h-full min-h-[190px] flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-plum">
                            {item.category}
                          </p>
                          <span className="rounded-[4px] bg-ivory px-2.5 py-0.5 text-[13px] font-semibold tabular-nums text-plum">
                            0{idx + 1}
                          </span>
                        </div>
                        <h3 className="mt-2.5 font-display text-xl font-medium text-plum">
                          {item.service}
                        </h3>
                        {renderFormattedPrice(item.price)}
                      </div>
                      <div className="mt-4 border-t border-gold/75 pt-3">
                        <p className="text-[14px] leading-relaxed text-plum">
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
                            className={`h-full rounded-3xl border bg-blush p-5 transition-all duration-300 sm:p-6 ${
                              isActive || isFocused
                                ? "border-mauve shadow-[0_20px_42px_-14px_rgba(75,54,64,0.2)]"
                                : "border-gold/80 opacity-95 shadow-[0_10px_24px_-14px_rgba(75,54,64,0.12)]"
                            }`}
                          >
                            <Link
                              href={item.href}
                              className="flex h-full min-h-[225px] flex-col justify-between"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2">
                                  <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-plum">
                                    {item.category}
                                  </p>
                                  <span
                                    className={`rounded-[4px] px-2.5 py-0.5 text-[13px] font-semibold tabular-nums transition-colors ${
                                      isActive
                                        ? "bg-mauve text-ivory"
                                        : "bg-ivory text-plum"
                                    }`}
                                  >
                                    0{item.logicalIndex + 1}
                                  </span>
                                </div>
                                <h3 className="mt-2.5 font-display text-xl font-medium text-plum sm:text-2xl">
                                  {item.service}
                                </h3>
                                {renderFormattedPrice(item.price)}
                              </div>

                              <div className="mt-4 border-t border-gold/75 pt-3.5">
                                <p className="text-sm leading-relaxed text-plum">
                                  {item.note}
                                </p>
                                <span className="mt-2.5 inline-block text-[13px] font-semibold text-plum underline decoration-mauve underline-offset-4">
                                  Explore Service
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
                <div className="relative z-20 flex h-full flex-col justify-between bg-white p-7">
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-[4px] bg-blush px-3.5 py-1.5 text-[13px] font-semibold text-plum">
                      <Sparkles className="h-3.5 w-3.5 text-plum" aria-hidden="true" />
                      <span>{pkg.audience}</span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-medium text-plum">
                      {pkg.title}
                    </h3>
                    <p className="mt-3 text-base leading-[1.65] text-plum">
                      {pkg.summary}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-gold/75 pt-4 text-sm text-plum">
                      {pkg.includes.map((inc) => (
                        <li key={inc} className="flex items-center gap-2.5">
                          <span className="h-2 w-2 shrink-0 rounded-full bg-logo-mauve" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <Link
                      href={`/book?service=${encodeURIComponent(pkg.bookValue)}`}
                      className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[4px] bg-mauve px-6 text-base font-semibold tracking-[0.02em] text-ivory transition-colors hover:bg-plum-soft"
                    >
                      Book Consultation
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
