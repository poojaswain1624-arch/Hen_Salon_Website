import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { homeSectionsData } from "@/data/home";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Packages & Indicative Pricing",
  description:
    "View indicative starting prices and consultation-tailored service combinations at HEN Salon Bangalore.",
};

export default function PackagesPage() {
  return (
    <>
      <section className="bg-plum py-16 text-ivory sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Packages & Indicative Pricing
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium tracking-tight text-ivory sm:text-5xl">
            Curated Studio Combinations
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/85">
            {siteConfig.pricingDisclaimer}
          </p>
        </div>
      </section>

      {/* Indicative Price Reference — Ivory */}
      <section className="bg-ivory py-16 text-plum sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-medium text-plum">
            Indicative Starting Rates
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {homeSectionsData.indicativePricing.map((item) => (
              <Link
                key={item.service}
                href={item.href}
                className="flex flex-col justify-between rounded-3xl border border-plum/15 bg-ivory-soft p-6 transition-colors hover:border-gold"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-plum/60">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-medium text-plum">
                    {item.service}
                  </h3>
                  <p className="mt-3 font-display text-2xl font-semibold text-plum">
                    {item.price}
                  </p>
                </div>
                <p className="mt-4 border-t border-plum/10 pt-3 text-xs text-plum/75">
                  {item.note}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Packages — Blush */}
      <section className="bg-blush py-16 text-plum sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-medium text-plum">
              Bespoke Multi-Service Packages
            </h2>
            <p className="mt-2 text-sm text-plum/80">
              Because hair length, strand count, lash fullness, and skin needs
              vary for every guest, package quotes are finalised during your
              studio consultation.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {homeSectionsData.packageThemes.map((pkg) => (
              <div
                key={pkg.title}
                className="flex flex-col justify-between rounded-3xl border border-plum/15 bg-ivory-soft p-7 shadow-sm"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blush px-3 py-1 text-[11px] font-medium text-plum">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>{pkg.audience}</span>
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-medium text-plum">
                    {pkg.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-plum/80">
                    {pkg.summary}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-plum/10 pt-4 text-xs text-plum/80">
                    {pkg.includes.map((inc) => (
                      <li key={inc} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/book?service=${encodeURIComponent(pkg.bookValue)}`}
                  className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-plum px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-plum-soft"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
