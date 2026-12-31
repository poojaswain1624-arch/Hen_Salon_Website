import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { serviceCategories, additionalTreatments } from "@/data/services";
import { siteConfig } from "@/data/site";
import { TiltServiceCard } from "@/components/services/TiltServiceCard";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore HEN Salon services in Bangalore: Hair & Remy extensions, Eyelash extensions, Nail extensions & gel polish, Permanent Makeup, Korean Colour Analysis, Facials & Korean Glass Skin.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero — Plum */}
      <section className="bg-plum py-16 text-ivory sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Service Directory
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium tracking-tight text-ivory sm:text-5xl">
            Hair, Eyelashes, Nails & Colour Artistry
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg">
            Every treatment at HEN begins with a personal consultation.{" "}
            {siteConfig.pricingDisclaimer}
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            {serviceCategories.map((cat) => (
              <Link
                key={cat.id}
                href={cat.href}
                className="rounded-full border border-gold/35 bg-plum-soft/60 px-4 py-2 text-xs font-medium tracking-wide text-ivory transition-colors hover:bg-gold hover:text-plum"
              >
                {cat.shortTitle}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Main 5 Studio Cards — Ivory */}
      <section className="bg-ivory py-16 text-plum sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {serviceCategories.map((cat) => (
              <TiltServiceCard key={cat.id} className="h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-plum/15 bg-ivory-soft shadow-sm">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={cat.photo.src}
                      alt={cat.photo.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                    {cat.startingPrice && (
                      <span className="absolute bottom-3 left-3 rounded-full bg-plum/90 px-3.5 py-1 text-xs font-medium text-gold backdrop-blur-sm">
                        {cat.startingPrice}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h2 className="font-display text-2xl font-medium text-plum">
                        {cat.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-plum/80">
                        {cat.description}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {cat.items.slice(0, 5).map((item) => (
                          <li
                            key={item.name}
                            className="rounded-full border border-plum/12 bg-white px-2.5 py-1 text-[11px] text-plum/80"
                          >
                            {item.name}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-plum/10 pt-4">
                      <Link
                        href={cat.href}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-plum hover:underline"
                      >
                        <span>View Details</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <Link
                        href="/book"
                        className="rounded-full bg-plum px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ivory hover:bg-plum-soft"
                      >
                        Book
                      </Link>
                    </div>
                  </div>
                </article>
              </TiltServiceCard>
            ))}
          </div>
        </div>
      </section>

      {/* Skin, Facials & Body Treatments — Blush */}
      <section className="bg-blush py-16 text-plum sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-plum/15 shadow-lg">
              <Image
                src={additionalTreatments.photo.src}
                alt={additionalTreatments.photo.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-plum/70">
              Additional Studio Care
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-plum">
              {additionalTreatments.title}
            </h2>
            <p className="mt-3 text-base text-plum/80">
              {additionalTreatments.summary}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {additionalTreatments.items.map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl border border-plum/10 bg-ivory-soft p-5"
                >
                  <h3 className="font-display text-lg font-medium text-plum">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-plum/75">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <Link
                href={`/book?service=${encodeURIComponent(
                  "Other — Facials / Korean Glass Skin / Massage & Body Treatment"
                )}`}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-plum px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory hover:bg-plum-soft"
              >
                <span>Book Skin or Body Care</span>
                <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
