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
import { ArrowRight, Sparkles } from "lucide-react";
import { heroTransformationJourneys } from "@/data/home";

gsap.registerPlugin(ScrollTrigger);

const ALL_STAGE_IMAGES = heroTransformationJourneys.flatMap((svc) =>
  svc.steps.map((st) => st.image)
);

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
  const totalFrames = ALL_STAGE_IMAGES.length; // 18 frames (6 services × 3 steps)

  const serviceIndex = Math.min(
    totalServices - 1,
    Math.floor(frameIndex / 3)
  );
  const stepIndex = frameIndex % 3;

  const activeService =
    heroTransformationJourneys[serviceIndex] ?? heroTransformationJourneys[0];
  const activeStep = activeService.steps[stepIndex] ?? activeService.steps[0];

  // Slow-motion GSAP ScrollTrigger scrubbing smoothly across all 18 transformation frames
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

  // Clicking a swatch or step scrolls smoothly to that exact frame in the slow-motion journey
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
      aria-label="HEN Salon Slow-Motion Scrolling Hero"
      className="relative bg-ivory text-plum"
      style={{ height: `${totalServices * 105}vh` }}
    >
      {/* Sticky Full-Viewport Frame During Slow-Motion Scrolling */}
      <div className="sticky top-16 flex h-[calc(100svh-8rem)] min-h-[480px] w-full flex-col overflow-hidden bg-ivory md:h-[calc(100svh-4rem)] lg:block lg:min-h-[600px]">
        {/* Full-Bleed Sunlit Salon Room */}
        <div className="relative min-h-[180px] w-full flex-1 overflow-hidden bg-ivory lg:absolute lg:inset-0 lg:h-full lg:flex-none">
          <div aria-hidden={canRenderWebGL} className="absolute inset-0">
            <Image
              src={activeStep.image}
              alt={activeStep.alt}
              fill
              priority
              sizes="100vw"
              className="scale-[1.07] object-cover object-[82%_24%] lg:object-center"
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

          {/* Left Warm-Ivory Plaster Blend (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 hidden bg-[linear-gradient(90deg,#F7ECE4_0%,rgba(247,236,228,0.88)_28%,rgba(247,236,228,0.35)_45%,rgba(247,236,228,0)_58%)] lg:block"
          />
        </div>

        {/* Left Editorial Copy */}
        <div className="pointer-events-none relative z-30 mx-auto flex w-full max-w-7xl shrink-0 flex-col justify-start px-4 pt-3.5 pb-4 sm:px-6 md:pb-8 lg:h-full lg:justify-center lg:px-8 lg:py-8">
          <div className="pointer-events-auto w-full max-w-xl lg:max-w-[42%]">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-gold/60 bg-white/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-plum shadow-sm backdrop-blur-sm sm:px-3.5">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-plum" aria-hidden="true" />
              <span className="truncate">
                {activeService.serviceName} · {activeStep.stepNumber}{" "}
                {activeStep.phase}
              </span>
            </div>

            <h1 className="mt-2 font-display text-[1.7rem] font-medium leading-[1.06] tracking-tight text-plum sm:mt-4 sm:text-4xl lg:text-[2.95rem]">
              {activeService.headline}
            </h1>

            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-plum/70 sm:mt-2 sm:text-sm">
              {activeStep.title}
            </p>

            <p className="mt-1 max-w-md text-sm leading-snug text-plum/85 sm:mt-2.5 sm:text-base sm:leading-relaxed">
              {activeService.description}
            </p>

            {activeService.startingPrice && (
              <div className="mt-2 inline-flex flex-col rounded-2xl border border-gold/55 bg-white/85 px-3.5 py-1.5 shadow-sm backdrop-blur-sm sm:mt-4 sm:px-4 sm:py-2">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-plum/65 sm:text-[11px]">
                  Indicative Starting Price
                </span>
                <span className="font-display text-base font-semibold text-plum sm:text-xl">
                  {activeService.startingPrice}
                </span>
              </div>
            )}

            <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-6 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <Link
                href={`/book?service=${encodeURIComponent(activeService.bookServiceValue)}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-plum px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ivory shadow-md transition-colors hover:bg-plum-soft sm:min-h-[46px] sm:px-6 sm:py-3"
              >
                <span className="sm:hidden">Book Now</span>
                <span className="hidden sm:inline">Book Appointment</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              </Link>

              <Link
                href={activeService.detailHref}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-plum/30 bg-white/85 px-3.5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-plum transition-colors hover:border-plum hover:bg-white sm:min-h-[46px] sm:px-5 sm:py-3"
              >
                <span className="truncate">
                  {serviceIndex === 0
                    ? "Explore Services"
                    : `Explore ${activeService.serviceName}`}
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Slow-Motion Scroll Progress Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-40 hidden h-1 bg-plum/10 lg:block"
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
