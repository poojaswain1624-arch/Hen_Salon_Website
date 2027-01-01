"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-logo-mauve/55 bg-ivory/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 text-plum"
          onClick={() => setMenuOpen(false)}
        >
          <span className="font-display text-2xl font-medium tracking-[0.14em] text-mauve">
            {siteConfig.brandName}
          </span>
          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-logo-mauve sm:inline-block"
          />
          <span className="hidden whitespace-nowrap text-[13px] font-semibold uppercase tracking-[0.16em] text-mauve sm:inline">
            {siteConfig.descriptor}
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {siteConfig.navigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? "font-semibold text-mauve underline decoration-mauve decoration-2 underline-offset-8"
                    : "text-plum hover:text-mauve"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={siteConfig.phoneHref}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[4px] border border-taupe/45 px-3.5 py-2 text-[13px] font-semibold tracking-wide text-plum transition-colors hover:border-mauve hover:text-mauve"
          >
            <Phone className="h-3.5 w-3.5 text-mauve" aria-hidden="true" />
            <span>{siteConfig.phone}</span>
          </a>
          <Link
            href="/book"
            className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] bg-mauve px-6 text-base font-semibold tracking-[0.02em] text-ivory transition-colors hover:bg-plum-soft"
          >
            Book Your Appointment
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-logo-mauve/60 text-plum transition-colors hover:bg-blush lg:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-logo-mauve/45 bg-ivory px-4 py-5 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {siteConfig.navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-[4px] px-3 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-mauve font-semibold text-ivory"
                      : "text-plum hover:bg-blush"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 border-t border-logo-mauve/45 pt-4">
            <p className="px-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-mauve">
              Service Studios
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2 px-1">
              {siteConfig.serviceSubNavigation.slice(1).map((sub) => (
                <Link
                  key={sub.href}
                  href={sub.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-[4px] border border-champagne/70 bg-white px-3 py-2.5 text-[13px] font-semibold text-plum hover:border-mauve hover:text-mauve"
                >
                  {sub.label}
                </Link>
              ))}
            </div>
            <p className="mt-4 px-3 text-[13px] text-plum">{siteConfig.hours}</p>
          </div>
        </div>
      )}
    </header>
  );
}
