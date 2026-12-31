import type { Metadata } from "next";
import { Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { BranchesSection } from "@/components/home/BranchesSection";

export const metadata: Metadata = {
  title: "Contact & Bangalore Locations",
  description:
    "Contact HEN Salon in Kalyan Nagar (HRBR Layout 1st Block) and Banashankari 6th Stage (80ft Road, Gubbalala), Bangalore. Open Monday to Sunday, 10 am to 8 pm.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-plum py-16 text-ivory sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Get In Touch
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium tracking-tight text-ivory sm:text-5xl">
            Contact HEN Salon Bangalore
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/85">
            Reach our Kalyan Nagar or Banashankari studio teams seven days a
            week for consultations, service guidance, or appointment bookings.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={siteConfig.phoneHref}
              className="rounded-2xl border border-ivory/15 bg-plum-deep/80 p-5 transition-colors hover:border-gold"
            >
              <Phone className="h-5 w-5 text-gold" aria-hidden="true" />
              <p className="mt-3 text-xs uppercase tracking-[0.16em] text-ivory/65">
                Phone
              </p>
              <p className="mt-1 font-display text-xl text-ivory">
                {siteConfig.phone}
              </p>
            </a>

            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-ivory/15 bg-plum-deep/80 p-5 transition-colors hover:border-gold"
            >
              <MessageCircle className="h-5 w-5 text-gold" aria-hidden="true" />
              <p className="mt-3 text-xs uppercase tracking-[0.16em] text-ivory/65">
                WhatsApp
              </p>
              <p className="mt-1 font-display text-xl text-ivory">
                {siteConfig.whatsappNumber}
              </p>
            </a>

            <a
              href={`mailto:${siteConfig.email}`}
              className="rounded-2xl border border-ivory/15 bg-plum-deep/80 p-5 transition-colors hover:border-gold"
            >
              <Mail className="h-5 w-5 text-gold" aria-hidden="true" />
              <p className="mt-3 text-xs uppercase tracking-[0.16em] text-ivory/65">
                Email
              </p>
              <p className="mt-1 text-base font-medium text-ivory break-all">
                {siteConfig.email}
              </p>
            </a>

            <div className="rounded-2xl border border-ivory/15 bg-plum-deep/80 p-5">
              <Clock className="h-5 w-5 text-gold" aria-hidden="true" />
              <p className="mt-3 text-xs uppercase tracking-[0.16em] text-ivory/65">
                Hours
              </p>
              <p className="mt-1 text-sm font-medium text-ivory">
                {siteConfig.hours}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-4 text-xs text-ivory/80">
            <a
              href={siteConfig.socials.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-gold underline-offset-4 hover:text-gold"
            >
              Instagram: {siteConfig.socials.instagram.handle}
            </a>
            <a
              href={siteConfig.socials.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-gold underline-offset-4 hover:text-gold"
            >
              YouTube: {siteConfig.socials.youtube.handle}
            </a>
          </div>
        </div>
      </section>

      <BranchesSection />
    </>
  );
}
