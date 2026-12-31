"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play } from "lucide-react";

function subscribeReducedMotion(cb: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function StudioVideoPlayer({
  caption = "Inside HEN Studio — Hair, Korean Colour Analysis, Eyelashes, Nails & Skin Care",
}: {
  caption?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
  const [userPaused, setUserPaused] = useState(false);

  const shouldPlay = !reducedMotion && !userPaused;

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    if (!shouldPlay) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && shouldPlay) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [shouldPlay]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setUserPaused(false);
      video.play().catch(() => {});
    } else {
      setUserPaused(true);
      video.pause();
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative aspect-video w-full overflow-hidden rounded-[2rem] border border-gold/30 bg-plum-deep shadow-2xl"
    >
      <video
        ref={videoRef}
        src="/videos/hen-studio-reel.mp4"
        poster="/images/hair-styling.jpg"
        autoPlay={!reducedMotion}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={caption}
        className="h-full w-full object-cover"
      />

      {/* Soft cinematic edge gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum-deep/85 via-transparent to-plum-deep/20"
      />

      <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 sm:inset-x-6 sm:bottom-5">
        <div className="max-w-xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold sm:text-[11px]">
            Studio Film
          </p>
          <p className="mt-0.5 font-display text-sm text-ivory sm:text-lg">
            {caption}
          </p>
        </div>

        <button
          type="button"
          onClick={togglePlayback}
          aria-label={shouldPlay ? "Pause studio film" : "Play studio film"}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-plum-deep/80 text-gold backdrop-blur-md transition-colors hover:bg-gold hover:text-plum"
        >
          {shouldPlay ? (
            <Pause className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Play className="h-4 w-4 translate-x-0.5" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
