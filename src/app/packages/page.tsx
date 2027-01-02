import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { homeSectionsData } from "@/data/home";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Packages & Consultations",
  description:
    "Explore consultation-tailored studio service combinations for hair extensions, eyelashes, nails, permanent makeup, and Korean colour analysis at HEN Salon Bangalore.",
};

export default function PackagesPage() {
  return (
    <>
      <section className="bg-mauve py-16 text-ivory sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-ivory">
            Packages & Studio Care
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.25rem,1.5rem+3vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.01em] text-ivory">
            Curated Studio Combinations
          </h1>
          <p className="mt-4 max-w-[65ch] text-base leading-[1.65] text-ivory">
            {siteConfig.consultationNote}
          </p>
        </div>
      </section>

      {/* Signature Treatments Reference — Ivory */}
      <section className="bg-ivory py-16 text-plum sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-[clamp(1.625rem,1.3rem+1.4vw,2.25rem)] font-medium leading-[1.15] text-plum">
            Signature Studio Services
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {homeSectionsData.featuredTreatments.map((item) => (
              <Link
                key={item.service}
                href={item.href}
                className="flex flex-col justify-between rounded-3xl border border-gold/80 bg-blush p-6 transition-colors hover:border-mauve"
              >
                <div>
                  <span className="text-[13px] font-semibold uppercase tracking-[0.12em] text-plum">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-medium text-plum">
                    {item.service}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-mauve">
                    {item.highlight}
                  </p>
                </div>
                <p className="mt-4 border-t border-gold/65 pt-3 text-sm text-plum">
                  {item.note}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Packages — Petal Tint */}
      <section className="bg-blush py-16 text-plum sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(1.625rem,1.3rem+1.4vw,2.25rem)] font-medium leading-[1.15] text-plum">
              Bespoke Multi-Service Packages
            </h2>
            <p className="mt-2 text-base text-plum">
              Because hair length, strand count, lash fullness, and skin needs
              vary for every guest, bespoke service plans are tailored during your
              studio consultation.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {homeSectionsData.packageThemes.map((pkg) => (
              <div
                key={pkg.title}
                className="flex flex-col justify-between rounded-3xl border border-logo-mauve/55 bg-ivory p-7 shadow-sm"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-blush px-3 py-1 text-[13px] font-semibold text-plum">
                    <Sparkles className="h-3.5 w-3.5 text-plum" aria-hidden="true" />
                    <span>{pkg.audience}</span>
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-medium text-plum">
                    {pkg.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-plum">
                    {pkg.summary}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-gold/65 pt-4 text-sm text-plum">
                    {pkg.includes.map((inc) => (
                      <li key={inc} className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-logo-mauve" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/book?service=${encodeURIComponent(pkg.bookValue)}`}
                  className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-[4px] bg-mauve px-6 text-base font-semibold tracking-[0.02em] text-ivory transition-colors hover:bg-plum-soft"
                >
                  Book Consultation
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
