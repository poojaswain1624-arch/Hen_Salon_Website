import type { Metadata } from "next";
import { Suspense } from "react";
import { Phone, Mail, Clock, MapPin, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { branches } from "@/data/branches";
import { BookPageClient } from "@/components/booking/BookPageClient";

export const metadata: Metadata = {
  title: "Book Appointment",
  description:
    "Book an appointment at HEN Salon in Kalyan Nagar or Banashankari, Bangalore. Hair extensions, eyelash extensions, gel nails, permanent makeup, and Korean colour analysis.",
};

export default function BookPage() {
  return (
    <>
      <section className="bg-mauve py-14 text-ivory sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-ivory">
            Appointments · Bangalore
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.25rem,1.5rem+3vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.01em] text-ivory">
            Book Your Studio Visit
          </h1>
          <p className="mt-4 max-w-[65ch] text-base leading-[1.65] text-ivory">
            Choose your preferred branch, service, date, and time.{" "}
            {siteConfig.pricingDisclaimer}
          </p>
        </div>
      </section>

      <section className="bg-ivory py-14 text-plum sm:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-3xl border border-plum/15 bg-ivory-soft p-8 text-sm text-plum/70">
                  Loading appointment form...
                </div>
              }
            >
              <BookPageClient />
            </Suspense>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-logo-mauve/55 bg-blush p-6 sm:p-7">
              <h2 className="font-display text-2xl font-medium text-plum">
                Direct Desk & Hours
              </h2>
              <ul className="mt-4 space-y-3 text-base text-plum">
                <li className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-mauve" aria-hidden="true" />
                  <span>{siteConfig.hours}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-mauve" aria-hidden="true" />
                  <a href={siteConfig.phoneHref} className="font-semibold text-mauve hover:underline">
                    {siteConfig.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MessageCircle
                    className="h-4 w-4 text-mauve"
                    aria-hidden="true"
                  />
                  <a
                    href={siteConfig.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    WhatsApp: {siteConfig.whatsappNumber}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-mauve" aria-hidden="true" />
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="hover:underline"
                  >
                    {siteConfig.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-gold/80 bg-white p-6 sm:p-7">
              <h2 className="font-display text-2xl font-medium text-plum">
                Studio Branches
              </h2>
              <div className="mt-4 space-y-4">
                {branches.map((branch) => (
                  <div
                    key={branch.id}
                    className="rounded-2xl border border-logo-mauve/40 bg-ivory p-4"
                  >
                    <p className="font-semibold text-plum">{branch.shortName}</p>
                    <p className="mt-1 flex items-start gap-2 text-[13px] text-plum">
                      <MapPin
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mauve"
                        aria-hidden="true"
                      />
                      <span>{branch.address}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
