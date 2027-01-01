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
    <footer className="border-t border-gold/55 bg-mauve text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div>
              <p className="font-display text-3xl font-medium tracking-[0.14em] text-ivory">
                {siteConfig.brandName}
              </p>
              <p className="mt-1 text-[13px] font-semibold uppercase tracking-[0.16em] text-ivory">
                {siteConfig.descriptor}
              </p>
              <p className="mt-2 border-t border-gold/55 pt-2 text-[13px] font-medium uppercase tracking-[0.14em] text-ivory">
                {siteConfig.tagline}
              </p>
            </div>
            <p className="text-base leading-relaxed text-ivory">
              Hair, eyelash, and nail extension studio in Bangalore offering
              consultation-led styling, permanent makeup, and Korean colour
              analysis.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={siteConfig.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[4px] border border-ivory/45 px-3.5 py-1.5 text-[13px] font-medium text-ivory transition-colors hover:bg-ivory hover:text-mauve"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                <span>{siteConfig.socials.instagram.handle}</span>
              </a>
              <a
                href={siteConfig.socials.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[4px] border border-ivory/45 px-3.5 py-1.5 text-[13px] font-medium text-ivory transition-colors hover:bg-ivory hover:text-mauve"
              >
                <YoutubeIcon className="h-3.5 w-3.5" />
                <span>{siteConfig.socials.youtube.handle}</span>
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-sans text-[13px] font-semibold uppercase tracking-[0.16em] text-ivory">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-base text-ivory">
              {siteConfig.serviceSubNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="underline-offset-4 transition-colors hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/packages"
                  className="underline-offset-4 transition-colors hover:underline"
                >
                  Packages
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-[13px] font-semibold uppercase tracking-[0.16em] text-ivory">
              Bangalore Studios
            </h2>
            <ul className="mt-4 space-y-4 text-base text-ivory">
              {branches.map((branch) => (
                <li key={branch.id} className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-ivory"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-ivory">
                      {branch.shortName}
                    </p>
                    <p className="mt-0.5 text-[13px] leading-relaxed text-ivory">
                      {branch.address}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-[13px] font-semibold uppercase tracking-[0.16em] text-ivory">
              Appointments & Hours
            </h2>
            <ul className="mt-4 space-y-3 text-base text-ivory">
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-1 h-4 w-4 shrink-0 text-ivory"
                  aria-hidden="true"
                />
                <span>{siteConfig.hours}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-ivory" aria-hidden="true" />
                <a
                  href={siteConfig.phoneHref}
                  className="underline-offset-4 hover:underline"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-ivory" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="underline-offset-4 hover:underline"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={siteConfig.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] text-ivory underline-offset-4 hover:underline"
                >
                  WhatsApp: {siteConfig.whatsappNumber}
                </a>
              </li>
            </ul>
            <div className="mt-5">
              <Link
                href="/book"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] bg-ivory px-6 text-base font-semibold tracking-[0.02em] text-mauve transition-colors hover:bg-blush hover:text-plum"
              >
                Book Your Appointment
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-gold/55 pt-6 text-[13px] text-ivory sm:flex-row sm:items-center">
          <p>{siteConfig.pricingDisclaimer}</p>
          <div className="flex items-center gap-5">
            {siteConfig.legalNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="underline-offset-4 hover:underline"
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
