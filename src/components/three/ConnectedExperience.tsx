"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import {
  Component,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { heroTransformationJourneys } from "@/data/home";
import { siteConfig } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

const FRAME_META = heroTransformationJourneys.flatMap(
  (service, serviceIndex) =>
    service.steps.map((step) => ({
      serviceIndex,
      service,
      step,
    }))
);

const SERVICE_FIRST_FRAME_INDEX = heroTransformationJourneys.map((service) =>
  FRAME_META.findIndex((entry) => entry.service.id === service.id)
);

const ALL_STAGE_IMAGES = FRAME_META.map((entry) => entry.step.image);

const LivingRoomCanvas = dynamic(() => import("./LivingRoomCanvas"), {
  ssr: false,
  loading: () => null,
});

class RoomErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function subscribeMedia(callback: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  window.addEventListener("resize", callback, { passive: true });
  return () => {
    mql.removeEventListener("change", callback);
    window.removeEventListener("resize", callback);
  };
}

let cachedWebGL: boolean | null = null;
function getWebGLSnapshot() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  if (cachedWebGL !== null) return cachedWebGL;
  try {
    const c = document.createElement("canvas");
    cachedWebGL = Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    cachedWebGL = false;
  }
  return cachedWebGL;
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getMobileSnapshot() {
  return window.innerWidth < 1024;
}

export function ConnectedExperience() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const targetFrameRef = useRef<number>(0);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const [frameIndex, setFrameIndex] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [phraseVisible, setPhraseVisible] = useState(true);

  const canRenderWebGL = useSyncExternalStore(
    subscribeMedia,
    getWebGLSnapshot,
    () => false
  );
  const reducedMotion = useSyncExternalStore(
    subscribeMedia,
    getReducedMotionSnapshot,
    () => false
  );
  const isMobile = useSyncExternalStore(
    subscribeMedia,
    getMobileSnapshot,
    () => false
  );

  const totalServices = heroTransformationJourneys.length;
  const totalFrames = ALL_STAGE_IMAGES.length;

  const activeMeta = FRAME_META[frameIndex] ?? FRAME_META[0];
  const serviceIndex = activeMeta.serviceIndex;
  const activeService = activeMeta.service;
  const activeStep = activeMeta.step;

  // Time-based italic headline phrase swap (~2.8s), matching editorial rhythm
  useEffect(() => {
    if (reducedMotion) return;
    let swapTimer: ReturnType<typeof setTimeout> | null = null;
    const interval = setInterval(() => {
      setPhraseVisible(false);
      swapTimer = setTimeout(() => {
        setPhraseIndex((prev) => (prev === 0 ? 1 : 0));
        setPhraseVisible(true);
      }, 280);
    }, 3000);

    return () => {
      clearInterval(interval);
      if (swapTimer) clearTimeout(swapTimer);
    };
  }, [reducedMotion]);

  // Slow-motion GSAP ScrollTrigger scrubbing smoothly across all transformation frames
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: wrapper,
        start: "top top",
        end: "bottom bottom",
        scrub: reducedMotion ? false : 1.35,
        onUpdate: (self) => {
          const rawFrame = self.progress * (totalFrames - 1);
          targetFrameRef.current = rawFrame;
          setScrollPct(Math.round(self.progress * 100));
          const nearest = Math.max(
            0,
            Math.min(totalFrames - 1, Math.round(rawFrame))
          );
          setFrameIndex(nearest);
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, [reducedMotion, totalFrames]);

  const scrollToFrame = (targetFrame: number) => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const clamped = Math.max(0, Math.min(totalFrames - 1, targetFrame));
    const rect = wrapper.getBoundingClientRect();
    const wrapperTop = rect.top + window.scrollY;
    const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight);
    const ratio = clamped / Math.max(1, totalFrames - 1);
    window.scrollTo({
      top: wrapperTop + scrollable * ratio,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const scrollToStudioFilm = () => {
    const el = document.getElementById("packages-and-prices");
    if (!el) return;
    el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  };

  const handlePointerMove = (clientX: number, clientY: number) => {
    if (reducedMotion) return;
    const el = wrapperRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
    const cx = Math.max(-1, Math.min(1, nx));
    const cy = Math.max(-1, Math.min(1, ny));
    pointerRef.current.x = cx;
    pointerRef.current.y = cy;
  };

  const activePhrase = reducedMotion
    ? activeService.accentPhrases[0]
    : activeService.accentPhrases[phraseIndex];

  return (
    <section
      ref={wrapperRef}
      onPointerMove={(e) => handlePointerMove(e.clientX, e.clientY)}
      onPointerLeave={() => {
        pointerRef.current.x = 0;
        pointerRef.current.y = 0;
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") scrollToFrame(frameIndex - 1);
        if (e.key === "ArrowRight") scrollToFrame(frameIndex + 1);
      }}
      aria-label="HEN Salon studio scroll story"
      className="relative bg-ivory text-plum"
      style={{ height: `${totalServices * 95}vh` }}
    >
      {/* Full-Bleed Sticky Frame */}
      <div className="sticky top-16 flex h-[calc(100svh-8rem)] min-h-[520px] w-full items-end overflow-hidden bg-ivory md:h-[calc(100svh-4rem)] md:items-center lg:min-h-[620px]">
        {/* Full-Bleed 2.5D Salon Background (Mobile + Desktop) */}
        <div className="absolute inset-0 h-full w-full overflow-hidden bg-ivory">
          <div aria-hidden={canRenderWebGL} className="absolute inset-0">
            <Image
              src={activeStep.image}
              alt={activeStep.alt}
              fill
              priority
              sizes="100vw"
              className="scale-[1.04] object-cover object-[76%_20%] lg:scale-[1.03] lg:object-center"
            />
          </div>

          {canRenderWebGL && (
            <div className="pointer-events-none relative z-10 h-full w-full">
              <RoomErrorBoundary fallback={null}>
                <LivingRoomCanvas
                  allImages={ALL_STAGE_IMAGES}
                  targetFrameRef={targetFrameRef}
                  pointerRef={pointerRef}
                  isMobile={isMobile}
                />
              </RoomErrorBoundary>
            </div>
          )}

          {/* Soft Warm Plaster Left Blend & Vignette (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 hidden bg-[linear-gradient(90deg,#F7ECE4_0%,rgba(247,236,228,0.92)_30%,rgba(247,236,228,0.45)_46%,rgba(247,236,228,0)_60%)] lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(ellipse_at_center,transparent_58%,rgba(42,21,32,0.08)_100%)]"
          />
        </div>

        {/* Right-Edge Vertical Story Stage Navigation Dots (Desktop & Tablet) */}
        <nav
          aria-label="Scroll story stages"
          className="pointer-events-auto absolute top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-end gap-3.5 md:flex lg:right-6"
        >
          {heroTransformationJourneys.map((svc, idx) => {
            const isActive = idx === serviceIndex;
            const targetIdx = SERVICE_FIRST_FRAME_INDEX[idx] ?? 0;
            return (
              <button
                key={svc.id}
                type="button"
                onClick={() => scrollToFrame(targetIdx)}
                aria-label={`Jump to ${svc.serviceName} stage`}
                aria-current={isActive ? "step" : undefined}
                className="group flex items-center gap-2.5 py-0.5 focus:outline-none"
              >
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all duration-200 ${
                    isActive
                      ? "bg-plum text-gold opacity-100 shadow-sm"
                      : "bg-ivory-soft/90 text-plum opacity-0 shadow-xs group-hover:opacity-100"
                  }`}
                >
                  {svc.serviceName}
                </span>
                <span
                  className={`block h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? "scale-150 border border-gold bg-plum ring-4 ring-gold/35"
                      : "bg-plum/30 group-hover:scale-125 group-hover:bg-plum/70"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Left Editorial Foreground — Full-width frosted card on Mobile, clean open negative-space column on Desktop */}
        <div className="pointer-events-none relative z-30 mx-auto w-full max-w-7xl px-3.5 pb-3 sm:px-6 md:pb-0 lg:px-8">
          <div className="pointer-events-auto w-full rounded-[22px] border border-gold/40 bg-ivory/90 p-3.5 shadow-[0_18px_40px_-14px_rgba(42,21,32,0.22)] backdrop-blur-md sm:p-4 md:max-w-xl md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none lg:max-w-[46%]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7D4450] sm:text-xs sm:tracking-[0.22em]">
              {activeService.categoryLabel}
            </p>

            <h1 className="mt-1 font-display text-[1.45rem] font-medium leading-[1.08] tracking-tight text-plum sm:mt-3 sm:text-5xl lg:text-[3.35rem]">
              <span className="block">{activeService.headlineLead}</span>
              <span
                className={`inline-block font-display italic text-[#8A4A3A] transition-[opacity,filter,transform] duration-400 ease-in-out ${
                  phraseVisible
                    ? "translate-y-0 opacity-100 blur-0"
                    : "-translate-y-1 opacity-0 blur-[6px]"
                }`}
              >
                {activePhrase}
              </span>
            </h1>

            <p className="mt-1.5 max-w-md text-[13px] leading-snug text-plum/85 sm:mt-4 sm:text-base sm:leading-relaxed">
              {activeService.description}
              {activeService.startingPrice && (
                <span className="mt-0.5 block font-medium text-plum sm:mt-1">
                  {activeService.startingPrice}
                </span>
              )}
            </p>

            {/* Primary CTA + Studio Desk Phone Row */}
            <div className="mt-3 flex flex-wrap items-center gap-3 sm:mt-6 sm:gap-4">
              <Link
                href={`/book?service=${encodeURIComponent(activeService.bookServiceValue)}`}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-plum px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ivory shadow-md transition-colors hover:bg-[#8A4A3A] sm:min-h-[46px] sm:px-6 sm:py-3 sm:tracking-[0.14em]"
              >
                <span>Book a consultation</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
              </Link>

              <div className="flex flex-col">
                <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-plum/60">
                  Direct Studio Desk
                </span>
                <a
                  href={siteConfig.phoneHref}
                  className="text-xs font-semibold text-[#8A4A3A] underline-offset-4 hover:underline sm:text-sm"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Secondary Play Action + Detail Link */}
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 sm:mt-5 sm:justify-start sm:gap-4">
              <button
                type="button"
                onClick={scrollToStudioFilm}
                className="group inline-flex min-h-[36px] items-center gap-2 text-xs font-semibold text-plum transition-colors hover:text-[#8A4A3A] sm:min-h-[40px] sm:gap-2.5"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-plum/20 bg-ivory-soft shadow-xs transition-colors group-hover:border-plum group-hover:bg-plum group-hover:text-ivory sm:h-8 sm:w-8">
                  <svg
                    viewBox="0 0 12 12"
                    fill="currentColor"
                    className="h-3 w-3 translate-x-[1px]"
                    aria-hidden="true"
                  >
                    <polygon points="3,2 10,6 3,10" />
                  </svg>
                </span>
                <span className="underline decoration-plum/35 underline-offset-4 group-hover:decoration-[#8A4A3A]">
                  Watch how HEN works
                </span>
              </button>

              <Link
                href={activeService.detailHref}
                className="text-xs font-semibold uppercase tracking-[0.12em] text-plum/75 underline decoration-gold underline-offset-4 hover:text-plum sm:tracking-[0.14em]"
              >
                Explore {activeService.serviceName}
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom-Left Subtle Caption (matches editorial bottom caption) */}
        <p className="pointer-events-none absolute bottom-3 left-4 z-30 hidden rounded-full bg-ivory/80 px-2.5 py-0.5 text-[11px] font-medium text-plum/70 sm:left-6 md:block md:bg-transparent md:px-0 lg:left-8">
          0{serviceIndex + 1} / 0{totalServices} · {activeService.serviceName} ·{" "}
          {activeStep.title}
        </p>

        {/* Bottom Slow-Motion Scroll Progress Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-40 hidden h-0.5 bg-plum/10 lg:block"
        >
          <div
            className="h-full bg-gold transition-[width] duration-150 ease-out"
            style={{ width: `${scrollPct}%` }}
          />
        </div>
      </div>
    </section>
  );
}
