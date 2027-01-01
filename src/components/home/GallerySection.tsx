"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { homeSectionsData } from "@/data/home";
import { siteConfig } from "@/data/site";
import {
  useFinePointer,
  useReducedMotionPreference,
} from "@/lib/useMediaPreferences";

interface GalleryPhoto {
  src: string;
  alt: string;
  category: string;
  title: string;
  shortcode: string;
  instagramUrl: string;
}

function LookbookTiltCard({
  photo,
  allowHoverTilt,
  onSelect,
}: {
  photo: GalleryPhoto;
  allowHoverTilt: boolean;
  onSelect: (photo: GalleryPhoto) => void;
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
      className={`group relative w-[72vw] max-w-[285px] shrink-0 overflow-hidden rounded-3xl border bg-plum shadow-lg sm:w-[270px] sm:max-w-none lg:w-[295px] ${
        allowHoverTilt
          ? "border-gold/65 transition-colors duration-300 hover:border-ivory"
          : "border-gold/55"
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(photo)}
        aria-label={`Watch ${photo.title} reel from @hen.salon`}
        className="relative block aspect-[4/5] w-full overflow-hidden text-left focus:outline-none"
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(max-width: 640px) 72vw, (max-width: 1024px) 270px, 295px"
          className={`object-cover object-top ${
            allowHoverTilt
              ? "transition-transform duration-500 group-hover:scale-105"
              : ""
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-plum/95 via-plum/20 to-transparent" />

        <figcaption
          className="absolute inset-x-4 bottom-4"
          style={allowHoverTilt ? { transform: "translateZ(18px)" } : undefined}
        >
          <span className="block text-[13px] font-semibold uppercase tracking-[0.14em] text-ivory">
            {photo.category}
          </span>
          <span className="mt-1 block font-display text-lg text-ivory">
            {photo.title}
          </span>
        </figcaption>
      </button>
    </motion.figure>
  );
}

const ROW_ONE_ITEMS: GalleryPhoto[] = homeSectionsData.gallery.slice(0, 5);
const ROW_TWO_ITEMS: GalleryPhoto[] = homeSectionsData.gallery.slice(5, 10);

export function GallerySection() {
  const shouldReduceMotion = useReducedMotionPreference();
  const isFinePointer = useFinePointer();
  const [touchPaused, setTouchPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [activeReel, setActiveReel] = useState<GalleryPhoto | null>(null);

  const allowHoverTilt = isFinePointer && !shouldReduceMotion;
  const isMarqueePaused =
    shouldReduceMotion || touchPaused || hoverPaused || activeReel !== null;

  useEffect(() => {
    if (!activeReel) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveReel(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeReel]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="overflow-x-clip border-t border-gold/55 bg-mauve py-12 text-ivory sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-gold/45 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-ivory">
              Studio Lookbook
            </p>
            <h2
              id="gallery-heading"
              className="mt-3 font-display text-[clamp(1.625rem,1.3rem+1.4vw,2.25rem)] font-medium leading-[1.15] text-ivory"
            >
              Real Transformations From Our{" "}
              <span className="italic">Bangalore</span> Studios
            </h2>
            <p className="mt-3 text-base leading-[1.65] text-ivory">
              Original reels and looks from{" "}
              <a
                href={siteConfig.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ivory underline decoration-gold underline-offset-4 hover:opacity-90"
              >
                {siteConfig.socials.instagram.handle}
              </a>{" "}
              — tap any look to open the studio reel viewer.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 self-start">
            <a
              href={siteConfig.socials.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] bg-ivory px-6 text-base font-semibold tracking-[0.02em] text-mauve transition-colors hover:bg-blush hover:text-plum"
            >
              Follow {siteConfig.socials.instagram.handle}
            </a>
            <Link
              href="/services"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] border border-ivory/65 px-6 text-base font-semibold tracking-[0.02em] text-ivory transition-colors hover:bg-ivory hover:text-mauve"
            >
              View Services
            </Link>
          </div>
        </div>
      </div>

      {/* Two Auto-Moving Image Rows in Opposite Directions */}
      <div className="mt-10">
        <div
          className="space-y-5 sm:space-y-6"
          onTouchStart={() => setTouchPaused(true)}
          onTouchEnd={() => setTouchPaused(false)}
          onTouchCancel={() => setTouchPaused(false)}
          onMouseEnter={() => {
            if (isFinePointer) setHoverPaused(true);
          }}
          onMouseLeave={() => {
            if (isFinePointer) setHoverPaused(false);
          }}
        >
          {shouldReduceMotion ? (
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-5 lg:px-8">
              {homeSectionsData.gallery.map((photo) => (
                <figure
                  key={photo.shortcode}
                  className="overflow-hidden rounded-3xl border border-gold/55 bg-plum"
                >
                  <button
                    type="button"
                    onClick={() => setActiveReel(photo)}
                    aria-label={`Watch ${photo.title} reel from @hen.salon`}
                    className="relative block aspect-[4/5] w-full overflow-hidden text-left"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-plum/95 via-plum/15 to-transparent" />
                    <figcaption className="absolute inset-x-4 bottom-4">
                      <span className="block text-[13px] font-semibold uppercase tracking-[0.14em] text-ivory">
                        {photo.category}
                      </span>
                      <span className="mt-1 block font-display text-lg text-ivory">
                        {photo.title}
                      </span>
                    </figcaption>
                  </button>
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
                          key={`r1-${dupIdx}-${photo.shortcode}`}
                          photo={photo}
                          allowHoverTilt={allowHoverTilt}
                          onSelect={setActiveReel}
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
                          key={`r2-${dupIdx}-${photo.shortcode}`}
                          photo={photo}
                          allowHoverTilt={allowHoverTilt}
                          onSelect={setActiveReel}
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

      {/* Interactive Instagram Reel Modal Viewer */}
      {activeReel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeReel.title} — HEN Salon Instagram Reel`}
          onClick={() => setActiveReel(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-plum/85 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-md flex-col overflow-hidden rounded-3xl border border-gold bg-ivory text-plum shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-logo-mauve/40 px-5 py-3.5">
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-mauve">
                  {activeReel.category}
                </p>
                <h3 className="font-display text-lg font-medium text-plum">
                  {activeReel.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveReel(null)}
                aria-label="Close reel viewer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-logo-mauve/60 bg-white text-plum transition-colors hover:bg-mauve hover:text-ivory"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative h-[480px] w-full bg-white sm:h-[540px]">
              <iframe
                title={`${activeReel.title} Instagram Reel`}
                src={`https://www.instagram.com/reel/${activeReel.shortcode}/embed/`}
                className="h-full w-full border-0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-logo-mauve/40 bg-ivory px-5 py-3">
              <a
                href={activeReel.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-mauve underline decoration-gold underline-offset-4 hover:text-plum"
              >
                <span>Open on Instagram</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <Link
                href="/book"
                onClick={() => setActiveReel(null)}
                className="inline-flex min-h-[40px] items-center rounded-[4px] bg-mauve px-4 py-1.5 text-sm font-semibold text-ivory hover:bg-plum-soft"
              >
                Book Visit
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
