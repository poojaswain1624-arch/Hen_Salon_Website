"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ExternalLink, X } from "lucide-react";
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
      className={`group relative w-[72vw] max-w-[285px] shrink-0 overflow-hidden rounded-3xl border bg-plum-deep shadow-lg sm:w-[270px] sm:max-w-none lg:w-[295px] ${
        allowHoverTilt
          ? "border-ivory/20 transition-colors duration-300 hover:border-gold/75"
          : "border-ivory/15"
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
        <div className="absolute inset-0 bg-gradient-to-t from-plum-deep/92 via-plum/15 to-plum/20" />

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
      className="overflow-x-clip bg-plum py-12 text-ivory sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Studio Lookbook · {siteConfig.socials.instagram.handle}
            </p>
            <h2
              id="gallery-heading"
              className="mt-3 font-display text-3xl font-medium tracking-tight text-ivory sm:text-4xl"
            >
              Real Transformations From Our Bangalore Studios
            </h2>
            <p className="mt-3 text-base text-ivory/80">
              Original reels and looks from{" "}
              <a
                href={siteConfig.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-gold underline decoration-gold/50 underline-offset-4 hover:text-gold-bright"
              >
                {siteConfig.socials.instagram.handle}
              </a>{" "}
              — tap any card to watch the reel inside the studio viewer.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 self-start">
            <a
              href={siteConfig.socials.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-plum transition-colors hover:bg-gold-bright"
            >
              <span>Follow {siteConfig.socials.instagram.handle}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <Link
              href="/services"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold transition-colors hover:bg-gold hover:text-plum"
            >
              <span>View Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
                  className="overflow-hidden rounded-3xl border border-ivory/15 bg-plum-deep"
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
                    <div className="absolute inset-0 bg-gradient-to-t from-plum-deep/92 via-plum/10 to-transparent" />
                    <figcaption className="absolute inset-x-4 bottom-4">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-plum-deep/85 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-md flex-col overflow-hidden rounded-3xl border border-gold/45 bg-ivory-soft text-plum shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-plum/10 px-5 py-3.5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-plum/65">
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
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-plum/20 bg-white text-plum transition-colors hover:bg-plum hover:text-ivory"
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

            <div className="flex items-center justify-between gap-3 border-t border-plum/10 bg-ivory px-5 py-3">
              <a
                href={activeReel.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-plum underline decoration-gold underline-offset-4 hover:text-plum-soft"
              >
                <span>Open on Instagram</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <Link
                href="/book"
                onClick={() => setActiveReel(null)}
                className="inline-flex min-h-[38px] items-center rounded-full bg-plum px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-ivory hover:bg-plum-soft"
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
