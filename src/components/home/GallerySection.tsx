"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Pause, Play } from "lucide-react";
import { homeSectionsData } from "@/data/home";
import {
  useFinePointer,
  useReducedMotionPreference,
} from "@/lib/useMediaPreferences";

interface GalleryPhoto {
  src: string;
  alt: string;
  category: string;
  title: string;
}

function LookbookTiltCard({
  photo,
  allowHoverTilt,
}: {
  photo: GalleryPhoto;
  allowHoverTilt: boolean;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 22, mass: 0.6 };
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-8, 8]),
    springConfig
  );
  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [8, -8]),
    springConfig
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!allowHoverTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.figure
      style={
        allowHoverTilt
          ? {
              perspective: 900,
              transformStyle: "preserve-3d",
              rotateX,
              rotateY,
            }
          : undefined
      }
      whileHover={allowHoverTilt ? { y: -6, scale: 1.02 } : undefined}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group relative w-[76vw] max-w-[300px] shrink-0 overflow-hidden rounded-3xl border bg-plum-deep shadow-lg sm:w-[290px] sm:max-w-none lg:w-[320px] ${
        allowHoverTilt
          ? "border-ivory/20 transition-colors duration-300 hover:border-gold/75"
          : "border-ivory/15"
      }`}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(max-width: 640px) 76vw, (max-width: 1024px) 290px, 320px"
          className={`object-cover ${
            allowHoverTilt
              ? "transition-transform duration-500 group-hover:scale-105"
              : ""
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-plum-deep/90 via-plum/15 to-transparent" />
        <figcaption
          className="absolute inset-x-4 bottom-4"
          style={allowHoverTilt ? { transform: "translateZ(18px)" } : undefined}
        >
          <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
            {photo.category}
          </span>
          <span className="mt-1 block font-display text-lg text-ivory">
            {photo.title}
          </span>
        </figcaption>
      </div>
    </motion.figure>
  );
}

const ROW_ONE_ITEMS: GalleryPhoto[] = homeSectionsData.gallery;
const ROW_TWO_ITEMS: GalleryPhoto[] = [
  ...homeSectionsData.gallery.slice(4),
  ...homeSectionsData.gallery.slice(0, 4),
].reverse();

export function GallerySection() {
  const shouldReduceMotion = useReducedMotionPreference();
  const isFinePointer = useFinePointer();
  const [userPaused, setUserPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);

  const allowHoverTilt = isFinePointer && !shouldReduceMotion;
  const isMarqueePaused = shouldReduceMotion || userPaused || hoverPaused;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="overflow-x-clip bg-plum py-12 text-ivory sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Studio Lookbook
            </p>
            <h2
              id="gallery-heading"
              className="mt-3 font-display text-3xl font-medium tracking-tight text-ivory sm:text-4xl"
            >
              Crafted Details Across Every Discipline
            </h2>
            <p className="mt-3 text-base text-ivory/80">
              From seamless hair extension movement and curved lash sets to
              glossy gel finishes and seasonal Korean colour palettes.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-full border border-gold/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold transition-colors hover:bg-gold hover:text-plum"
          >
            <span>View Service Studios</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Two Auto-Moving Image Rows in Opposite Directions */}
      <div className="mt-10">
        <div className="mx-auto mb-5 flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold/85">
            Lookbook Gallery · Opposite Flow
          </p>

          {!shouldReduceMotion && (
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={
                userPaused
                  ? "Resume lookbook motion"
                  : "Pause lookbook motion"
              }
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-gold/35 bg-plum-deep px-4 text-xs font-semibold uppercase tracking-[0.12em] text-gold transition-colors hover:bg-gold hover:text-plum"
            >
              {userPaused ? (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          )}
        </div>

        <div
          className="space-y-5 sm:space-y-6"
          onTouchStart={() => setUserPaused(true)}
          onMouseEnter={() => {
            if (isFinePointer) setHoverPaused(true);
          }}
          onMouseLeave={() => {
            if (isFinePointer) setHoverPaused(false);
          }}
        >
          {shouldReduceMotion ? (
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
              {homeSectionsData.gallery.map((photo) => (
                <figure
                  key={photo.title}
                  className="overflow-hidden rounded-3xl border border-ivory/15 bg-plum-deep"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-plum-deep/90 via-plum/10 to-transparent" />
                    <figcaption className="absolute inset-x-4 bottom-4">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                        {photo.category}
                      </span>
                      <span className="mt-1 block font-display text-lg text-ivory">
                        {photo.title}
                      </span>
                    </figcaption>
                  </div>
                </figure>
              ))}
            </div>
          ) : (
            <>
              {/* Row 1: Right-to-Left auto-moving track */}
              <div className="w-full overflow-hidden py-1">
                <div
                  data-marquee-row="left"
                  style={{
                    animationPlayState: isMarqueePaused ? "paused" : "running",
                  }}
                  className="hen-marquee-left flex w-max will-change-transform"
                >
                  {[0, 1].map((dupIdx) => (
                    <div
                      key={dupIdx}
                      aria-hidden={dupIdx === 1}
                      className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5"
                    >
                      {ROW_ONE_ITEMS.map((photo) => (
                        <LookbookTiltCard
                          key={`r1-${dupIdx}-${photo.title}`}
                          photo={photo}
                          allowHoverTilt={allowHoverTilt}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Row 2: Left-to-Right auto-moving track (opposite direction) */}
              <div className="w-full overflow-hidden py-1">
                <div
                  data-marquee-row="right"
                  style={{
                    animationPlayState: isMarqueePaused ? "paused" : "running",
                  }}
                  className="hen-marquee-right flex w-max will-change-transform"
                >
                  {[0, 1].map((dupIdx) => (
                    <div
                      key={dupIdx}
                      aria-hidden={dupIdx === 1}
                      className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5"
                    >
                      {ROW_TWO_ITEMS.map((photo) => (
                        <LookbookTiltCard
                          key={`r2-${dupIdx}-${photo.title}`}
                          photo={photo}
                          allowHoverTilt={allowHoverTilt}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
