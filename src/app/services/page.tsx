import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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
      {/* Hero — Deep Mauve */}
      <section className="bg-mauve py-16 text-ivory sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-ivory">
            Service Directory
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.25rem,1.5rem+3vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.01em] text-ivory">
            Hair, Eyelashes, Nails & Colour Artistry
          </h1>
          <p className="mt-4 max-w-[65ch] text-base leading-[1.65] text-ivory sm:text-lg">
            Every treatment at HEN begins with a personal consultation.{" "}
            {siteConfig.pricingDisclaimer}
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            {serviceCategories.map((cat) => (
              <Link
                key={cat.id}
                href={cat.href}
                className="rounded-[4px] border border-ivory/60 bg-plum-soft px-4 py-2 text-[13px] font-semibold tracking-wide text-ivory transition-colors hover:bg-ivory hover:text-mauve"
              >
                {cat.shortTitle}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Main 5 Studio Cards — Ivory */}
      <section className="bg-ivory py-14 text-plum sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {serviceCategories.map((cat) => (
              <TiltServiceCard key={cat.id} className="h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-gold/80 bg-white shadow-sm">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={cat.photo.src}
                      alt={cat.photo.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                    {cat.startingPrice && (
                      <span className="hen-price absolute bottom-3 left-3 rounded-[4px] bg-mauve px-3.5 py-1 text-sm text-ivory shadow-sm">
                        {cat.startingPrice}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h2 className="font-display text-2xl font-medium text-plum">
                        {cat.title}
                      </h2>
                      <p className="mt-2 text-base leading-[1.6] text-plum">
                        {cat.description}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {cat.items.slice(0, 5).map((item) => (
                          <li
                            key={item.name}
                            className="rounded-[4px] border border-logo-mauve/55 bg-blush px-2.5 py-1 text-[13px] font-medium text-plum"
                          >
                            {item.name}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-gold/65 pt-4">
                      <Link
                        href={cat.href}
                        className="text-[13px] font-semibold uppercase tracking-[0.12em] text-mauve hover:underline"
                      >
                        View Details
                      </Link>
                      <Link
                        href="/book"
                        className="inline-flex min-h-[42px] items-center rounded-[4px] bg-mauve px-5 text-sm font-semibold text-ivory hover:bg-plum-soft"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                </article>
              </TiltServiceCard>
            ))}
          </div>
        </div>
      </section>

      {/* Skin, Facials & Body Treatments — Petal Tint */}
      <section className="bg-blush py-16 text-plum sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-logo-mauve/60 shadow-lg">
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
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-plum">
              Additional Studio Care
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.625rem,1.3rem+1.4vw,2.25rem)] font-medium leading-[1.15] text-plum">
              {additionalTreatments.title}
            </h2>
            <p className="mt-3 text-base text-plum">
              {additionalTreatments.summary}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {additionalTreatments.items.map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl border border-logo-mauve/55 bg-ivory p-5"
                >
                  <h3 className="font-display text-lg font-medium text-plum">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-plum">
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
                className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] bg-plum px-6 text-base font-semibold tracking-[0.02em] text-ivory hover:bg-mauve"
              >
                Book Skin Care
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
