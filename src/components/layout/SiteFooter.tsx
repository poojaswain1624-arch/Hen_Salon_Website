import Link from "next/link";
import { Mail, Phone, Clock, MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";
import { branches } from "@/data/branches";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-gold/20 bg-plum text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div>
              <p className="font-display text-3xl font-semibold tracking-[0.14em] text-ivory">
                {siteConfig.brandName}
              </p>
              <p className="mt-1 font-display text-sm italic text-gold">
                {siteConfig.tagline}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-ivory/75">
              Hair, eyelash, and nail extension studio in Bangalore offering
              consultation-led styling, permanent makeup, and Korean colour
              analysis.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={siteConfig.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-ivory/20 px-3 py-1.5 text-xs text-ivory/90 transition-colors hover:border-gold hover:text-gold"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-gold" />
                <span>{siteConfig.socials.instagram.handle}</span>
              </a>
              <a
                href={siteConfig.socials.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-ivory/20 px-3 py-1.5 text-xs text-ivory/90 transition-colors hover:border-gold hover:text-gold"
              >
                <YoutubeIcon className="h-3.5 w-3.5 text-gold" />
                <span>{siteConfig.socials.youtube.handle}</span>
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              {siteConfig.serviceSubNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/packages"
                  className="transition-colors hover:text-gold"
                >
                  Packages
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Bangalore Studios
            </h2>
            <ul className="mt-4 space-y-4 text-sm text-ivory/80">
              {branches.map((branch) => (
                <li key={branch.id} className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-ivory">{branch.shortName}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-ivory/70">
                      {branch.address}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Appointments & Hours
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-ivory/80">
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span>{siteConfig.hours}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a
                  href={siteConfig.phoneHref}
                  className="transition-colors hover:text-gold"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-gold"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={siteConfig.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-ivory/75 transition-colors hover:text-gold"
                >
                  WhatsApp: {siteConfig.whatsappNumber}
                </a>
              </li>
            </ul>
            <div className="mt-5">
              <Link
                href="/book"
                className="inline-flex items-center justify-center rounded-full bg-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-plum transition-colors hover:bg-gold-bright"
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-ivory/15 pt-6 text-xs text-ivory/60 sm:flex-row sm:items-center">
          <p>{siteConfig.pricingDisclaimer}</p>
          <div className="flex items-center gap-5">
            {siteConfig.legalNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
