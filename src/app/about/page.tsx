import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/data/site";
import { branches } from "@/data/branches";
import { stockPhotos } from "@/data/stockPhotos";
import { homeSectionsData } from "@/data/home";
import { StudioVideoPlayer } from "@/components/media/StudioVideoPlayer";

export const metadata: Metadata = {
  title: "About HEN Salon",
  description:
    "Learn about HEN Salon in Bangalore — Naturally Enhanced. Professionally Perfected. Hair extensions, eyelashes, nails, permanent makeup, and Korean colour analysis.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero — Plum */}
      <section className="bg-plum py-16 text-ivory sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              About HEN Salon
            </p>
            <h1 className="mt-3 font-display text-4xl font-medium tracking-tight text-ivory sm:text-5xl">
              {siteConfig.tagline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">
              HEN is a dedicated hair, eyelash, and nail extension studio in
              Bangalore built on unhurried personal consultations, fine detail,
              and results that blend harmoniously with your natural features.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/book"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-gold px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-plum transition-colors hover:bg-gold-bright"
              >
                <span>Book Appointment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[48px] items-center rounded-full border border-ivory/30 px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                Explore Services
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-gold/25 shadow-2xl">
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
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-plum/65">
              Our Approach
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-plum sm:text-4xl">
              Tailored Craftsmanship Over One-Size-Fits-All
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {homeSectionsData.whyHen.map((pillar, i) => (
              <div
                key={pillar.title}
                className="rounded-3xl border border-plum/15 bg-ivory-soft p-7 shadow-sm"
              >
                <span className="font-display text-lg font-semibold text-plum/45">
                  0{i + 1}
                </span>
                <h3 className="mt-2 font-display text-2xl font-medium text-plum">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-plum/80">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Film — Plum */}
      <section className="bg-plum py-16 text-ivory sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Studio Showreel
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-ivory sm:text-4xl">
              Hair, Lashes, Nails, Colour Analysis & Skin Care in Motion
            </h2>
          </div>
          <div className="mt-8">
            <StudioVideoPlayer />
          </div>
        </div>
      </section>

      {/* Studios — Blush */}
      <section className="bg-blush py-16 text-plum sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-plum/70">
              Our Bangalore Studios
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-plum">
              Two Locations, One Consistent Standard
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {branches.map((branch) => (
              <div
                key={branch.id}
                className="rounded-3xl border border-plum/15 bg-ivory-soft p-7 shadow-sm"
              >
                <h3 className="font-display text-2xl font-medium text-plum">
                  {branch.name}
                </h3>
                <p className="mt-3 flex items-start gap-2.5 text-sm text-plum/85">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-plum/70"
                    aria-hidden="true"
                  />
                  <span>{branch.address}</span>
                </p>
                <p className="mt-2 flex items-center gap-2.5 text-sm text-plum/80">
                  <Clock
                    className="h-4 w-4 shrink-0 text-plum/70"
                    aria-hidden="true"
                  />
                  <span>{branch.hours}</span>
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/book?branch=${encodeURIComponent(branch.shortName)}`}
                    className="inline-flex min-h-[44px] items-center rounded-full bg-plum px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory hover:bg-plum-soft"
                  >
                    Book This Studio
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex min-h-[44px] items-center rounded-full border border-plum/25 px-5 py-2.5 text-xs font-medium text-plum hover:bg-white"
                  >
                    View Maps & Contact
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
