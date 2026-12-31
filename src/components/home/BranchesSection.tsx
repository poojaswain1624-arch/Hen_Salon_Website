"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  RotateCw,
  ArrowRight,
} from "lucide-react";
import { branches, type Branch } from "@/data/branches";
import {
  useFinePointer,
  useReducedMotionPreference,
} from "@/lib/useMediaPreferences";

function LocationFlipCard({ branch }: { branch: Branch }) {
  const shouldReduceMotion = useReducedMotionPreference();
  const isFinePointer = useFinePointer();

  const [pinnedFlip, setPinnedFlip] = useState(false);
  const [hovered, setHovered] = useState(false);

  const isFlipped = pinnedFlip || (isFinePointer && hovered);

  const handleToggleFlip = () => {
    if (isFlipped) {
      setPinnedFlip(false);
      setHovered(false);
    } else {
      setPinnedFlip(true);
    }
  };

  return (
    <div
      style={shouldReduceMotion ? undefined : { perspective: "1200px" }}
      onMouseEnter={() => {
        if (isFinePointer && !shouldReduceMotion) setHovered(true);
      }}
      onMouseLeave={() => {
        if (isFinePointer) setHovered(false);
      }}
      className="h-[530px] w-full sm:h-[520px]"
    >
      <div
        data-branch-card={branch.id}
        data-flipped={isFlipped ? "true" : "false"}
        onClick={handleToggleFlip}
        role="group"
        aria-label={`${branch.name} interactive location card`}
        style={
          shouldReduceMotion
            ? undefined
            : {
                transformStyle: "preserve-3d",
                transition:
                  "transform 680ms cubic-bezier(0.22, 1, 0.36, 1)",
                transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
              }
        }
        className="relative h-full w-full cursor-pointer rounded-3xl"
      >
        {/* FRONT FACE: Salon Photo + Quick Summary + Flip Trigger */}
        <div
          aria-hidden={isFlipped}
          style={
            shouldReduceMotion
              ? undefined
              : {
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                }
          }
          className={`absolute inset-0 overflow-hidden rounded-3xl border border-gold/40 bg-plum-deep shadow-lg ${
            shouldReduceMotion && isFlipped
              ? "pointer-events-none hidden"
              : isFlipped
                ? "pointer-events-none"
                : "pointer-events-auto"
          }`}
        >
          <Image
            src={branch.image}
            alt={branch.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-plum-deep via-plum/35 to-plum/10" />

          {/* Top Studio Pill */}
          <div className="absolute top-5 right-5 left-5 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-plum-deep/85 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{branch.postalCode}</span>
            </span>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setPinnedFlip(true);
              }}
              aria-label={`View map, address and booking for ${branch.shortName}`}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-ivory/30 bg-plum-deep/85 px-3.5 text-xs font-medium text-ivory backdrop-blur-md transition-colors hover:border-gold hover:text-gold"
            >
              <RotateCw className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>{isFinePointer ? "Map & Details" : "Tap for Map"}</span>
            </button>
          </div>

          {/* Bottom Studio Title & Quick Link */}
          <div className="absolute right-6 bottom-6 left-6 text-ivory">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              {branch.hours}
            </p>
            <h3 className="mt-2 font-display text-2xl font-medium text-ivory sm:text-3xl">
              {branch.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ivory/85">
              {branch.address}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setPinnedFlip(true);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-plum transition-colors hover:bg-gold-bright"
              >
                <span>{isFinePointer ? "Flip for Map & Book" : "Tap for Map & Book"}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* BACK FACE: Map, Full Address, Hours, Phone & Book Button */}
        <div
          aria-hidden={!isFlipped}
          style={
            shouldReduceMotion
              ? undefined
              : {
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }
          }
          className={`absolute inset-0 flex flex-col overflow-hidden rounded-3xl border border-gold/55 bg-ivory-soft shadow-xl ${
            shouldReduceMotion && !isFlipped
              ? "pointer-events-none hidden"
              : !isFlipped
                ? "pointer-events-none"
                : "pointer-events-auto"
          }`}
        >
          <div className="relative h-48 w-full shrink-0 border-b border-plum/10 bg-ivory-muted sm:h-52">
            {isFlipped ? (
              <iframe
                title={`Map showing ${branch.name}`}
                src={branch.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
                allowFullScreen
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xs font-medium uppercase tracking-[0.16em] text-plum/45">
                Interactive Studio Map
              </div>
            )}
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex flex-1 cursor-default flex-col justify-between p-5 sm:p-6"
          >
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-2xl font-medium text-plum">
                  {branch.name}
                </h3>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPinnedFlip(false);
                    setHovered(false);
                  }}
                  aria-label={`Show studio photo for ${branch.shortName}`}
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full border border-plum/20 bg-white px-3 text-xs font-semibold text-plum shadow-xs transition-colors hover:bg-plum hover:text-ivory"
                >
                  <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Photo</span>
                </button>
              </div>
              <p className="flex items-start gap-2.5 text-sm text-plum/85">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-plum/70"
                  aria-hidden="true"
                />
                <span>{branch.address}</span>
              </p>
              <p className="flex items-center gap-2.5 text-sm text-plum/80">
                <Clock
                  className="h-4 w-4 shrink-0 text-plum/70"
                  aria-hidden="true"
                />
                <span>{branch.hours}</span>
              </p>
              <p className="flex items-center gap-2.5 text-sm text-plum/80">
                <Phone
                  className="h-4 w-4 shrink-0 text-plum/70"
                  aria-hidden="true"
                />
                <a
                  href={`tel:+91${branch.phone}`}
                  className="font-medium hover:underline"
                >
                  {branch.phone}
                </a>
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href={`/book?branch=${encodeURIComponent(branch.shortName)}`}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full bg-plum px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-plum-soft sm:flex-initial"
              >
                Book This Branch
              </Link>
              <a
                href={branch.mapQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-plum/25 px-4 py-2.5 text-xs font-medium text-plum transition-colors hover:bg-blush/50"
              >
                <span>Open in Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BranchesSection() {
  return (
    <section
      id="branches"
      aria-labelledby="branches-heading"
      className="bg-ivory py-16 text-plum sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-plum/65">
            Two Bangalore Locations
          </p>
          <h2
            id="branches-heading"
            className="mt-3 font-display text-3xl font-medium tracking-tight text-plum sm:text-4xl"
          >
            Visit HEN in Kalyan Nagar or Banashankari
          </h2>
          <p className="mt-3 text-base text-plum/80">
            Both studios are open Monday to Sunday from 10 am to 8 pm. Call{" "}
            <a
              href="tel:+919620471719"
              className="font-medium underline decoration-gold underline-offset-4"
            >
              9620471719
            </a>{" "}
            or book online before your visit.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {branches.map((branch) => (
            <LocationFlipCard key={branch.id} branch={branch} />
          ))}
        </div>
      </div>
    </section>
  );
}
