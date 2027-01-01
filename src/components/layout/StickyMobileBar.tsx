"use client";

import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

export function StickyMobileBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-gold/65 bg-mauve px-3 py-2.5 text-ivory shadow-[0_-8px_24px_rgba(75,54,64,0.22)] md:hidden"
      style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={siteConfig.phoneHref}
          aria-label={`Call HEN Salon at ${siteConfig.phone}`}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] border border-ivory/45 bg-plum-soft px-3 text-[13px] font-semibold tracking-wide text-ivory transition-colors active:bg-plum"
        >
          <Phone className="h-4 w-4 text-ivory" aria-hidden="true" />
          <span>Call Salon</span>
        </a>

        <a
          href={siteConfig.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp HEN Salon (${siteConfig.whatsappNumber})`}
          title={siteConfig.whatsappNumber}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] bg-ivory px-3 text-[13px] font-semibold tracking-wide text-mauve transition-colors active:bg-blush"
        >
          <MessageCircle className="h-4 w-4 text-mauve" aria-hidden="true" />
          <span>WhatsApp Us</span>
        </a>
      </div>
    </div>
  );
}
