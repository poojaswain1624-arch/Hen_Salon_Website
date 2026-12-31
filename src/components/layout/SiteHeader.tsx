"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Calendar } from "lucide-react";
import { siteConfig } from "@/data/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-plum/10 bg-ivory/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-baseline gap-2.5 text-plum"
          onClick={() => setMenuOpen(false)}
        >
          <span className="font-display text-2xl font-semibold tracking-[0.14em] text-plum">
            {siteConfig.brandName}
          </span>
          <span className="hidden text-[11px] uppercase tracking-[0.2em] text-plum/70 sm:inline">
            Hair · Eye · Nail
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 md:flex"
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
                className={`text-sm tracking-wide transition-colors ${
                  isActive
                    ? "font-medium text-plum underline decoration-gold decoration-2 underline-offset-8"
                    : "text-plum/75 hover:text-plum"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={siteConfig.phoneHref}
            className="inline-flex items-center gap-1.5 rounded-full border border-plum/20 px-3.5 py-2 text-xs font-medium tracking-wide text-plum transition-colors hover:border-plum/40 hover:bg-blush/50"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{siteConfig.phone}</span>
          </a>
          <Link
            href="/book"
            className="inline-flex items-center gap-2 rounded-full bg-plum px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-plum-soft"
          >
            <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>Book Appointment</span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-plum/15 text-plum transition-colors hover:bg-blush/50 md:hidden"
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
          className="border-t border-plum/10 bg-ivory px-4 py-5 shadow-lg md:hidden"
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
                  className={`rounded-xl px-3 py-3 text-base transition-colors ${
                    isActive
                      ? "bg-plum text-ivory font-medium"
                      : "text-plum hover:bg-blush/60"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 border-t border-plum/10 pt-4">
            <p className="px-3 text-xs uppercase tracking-[0.18em] text-plum/60">
              Service Studios
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2 px-1">
              {siteConfig.serviceSubNavigation.slice(1).map((sub) => (
                <Link
                  key={sub.href}
                  href={sub.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg border border-plum/10 bg-ivory-soft px-3 py-2.5 text-xs font-medium text-plum hover:border-gold"
                >
                  {sub.label}
                </Link>
              ))}
            </div>
            <p className="mt-4 px-3 text-xs text-plum/70">{siteConfig.hours}</p>
          </div>
        </div>
      )}
    </header>
  );
}
