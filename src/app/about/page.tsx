import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/data/site";
import { branches } from "@/data/branches";
import { stockPhotos } from "@/data/stockPhotos";
import { homeSectionsData } from "@/data/home";
import { StudioVideoPlayer } from "@/components/media/StudioVideoPlayer";

export const metadata: Metadata = {
  title: "About HEN Salon",
  description:
    "Learn about HEN Salon in Bangalore — Rooted in Thailand. Refined for India. Hair extensions, eyelashes, nails, permanent makeup, and Korean colour analysis.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero — Deep Mauve */}
      <section className="bg-mauve py-16 text-ivory sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-ivory">
              About HEN Salon
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.25rem,1.5rem+3vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.01em] text-ivory">
              Thoughtful Beauty, <span className="italic">Refined</span> For You
            </h1>
            <p className="mt-3 text-[13px] font-medium uppercase tracking-[0.14em] text-ivory">
              {siteConfig.tagline}
            </p>
            <p className="mt-5 max-w-[65ch] text-base leading-[1.65] text-ivory sm:text-lg">
              HEN is a dedicated hair, eyelash, and nail extension studio in
              Bangalore built on unhurried personal consultations, fine detail,
              and results that blend harmoniously with your natural features.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/book"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] bg-ivory px-6 text-base font-semibold tracking-[0.02em] text-mauve transition-colors hover:bg-blush hover:text-plum"
              >
                Book Your Appointment
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] border border-ivory/65 px-6 text-base font-semibold tracking-[0.02em] text-ivory transition-colors hover:bg-ivory hover:text-mauve"
              >
                Explore Services
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-gold/75 shadow-2xl">
              <Image
                src={stockPhotos.studio.src}
                alt={stockPhotos.studio.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy — Ivory */}
      <section className="bg-ivory py-16 text-plum sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-mauve">
              Our Approach
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.625rem,1.3rem+1.4vw,2.25rem)] font-medium leading-[1.15] text-plum">
              Tailored Craftsmanship Over One-Size-Fits-All
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {homeSectionsData.whyHen.map((pillar, i) => (
              <div
                key={pillar.title}
                className="rounded-3xl border border-gold/80 bg-white p-7 shadow-sm"
              >
                <span className="font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-mauve">
                  0{i + 1}
                </span>
                <h3 className="mt-2 font-display text-2xl font-medium text-plum">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-base leading-[1.65] text-plum">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Film — Deep Mauve */}
      <section className="bg-mauve py-16 text-ivory sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-ivory">
              Studio Showreel
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.625rem,1.3rem+1.4vw,2.25rem)] font-medium leading-[1.15] text-ivory">
              Hair, Lashes, Nails, Colour Analysis & Skin Care in Motion
            </h2>
          </div>
          <div className="mt-8">
            <StudioVideoPlayer />
          </div>
        </div>
      </section>

      {/* Studios — Petal Tint */}
      <section className="bg-blush py-16 text-plum sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-plum">
              Our Bangalore Studios
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.625rem,1.3rem+1.4vw,2.25rem)] font-medium leading-[1.15] text-plum">
              Two Locations, One Consistent Standard
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {branches.map((branch) => (
              <div
                key={branch.id}
                className="rounded-3xl border border-logo-mauve/55 bg-ivory p-7 shadow-sm"
              >
                <h3 className="font-display text-2xl font-medium text-plum">
                  {branch.name}
                </h3>
                <p className="mt-3 flex items-start gap-2.5 text-base text-plum">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-mauve"
                    aria-hidden="true"
                  />
                  <span>{branch.address}</span>
                </p>
                <p className="mt-2 flex items-center gap-2.5 text-base text-plum">
                  <Clock
                    className="h-4 w-4 shrink-0 text-mauve"
                    aria-hidden="true"
                  />
                  <span>{branch.hours}</span>
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/book?branch=${encodeURIComponent(branch.shortName)}`}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] bg-plum px-6 text-base font-semibold text-ivory transition-colors hover:bg-mauve"
                  >
                    Book This Studio
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] border border-plum bg-white px-5 text-base font-semibold text-plum transition-colors hover:bg-plum hover:text-ivory"
                  >
                    View Contact
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
