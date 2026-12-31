"use client";

import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

export function StickyMobileBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-gold/25 bg-plum/95 px-3 py-2.5 text-ivory shadow-[0_-8px_24px_rgba(42,21,32,0.28)] backdrop-blur-md md:hidden"
      style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={siteConfig.phoneHref}
          aria-label={`Call HEN Salon at ${siteConfig.phone}`}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-ivory/20 bg-plum-soft/70 px-3 text-xs font-medium tracking-wide text-ivory transition-colors active:bg-plum-soft"
        >
          <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={siteConfig.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp HEN Salon (${siteConfig.whatsappNumber})`}
          title={siteConfig.whatsappNumber}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-ivory/20 bg-plum-soft/70 px-3 text-xs font-medium tracking-wide text-ivory transition-colors active:bg-plum-soft"
        >
          <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
