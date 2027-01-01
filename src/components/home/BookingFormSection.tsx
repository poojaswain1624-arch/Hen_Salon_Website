import { Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { BookingForm } from "@/components/booking/BookingForm";

export function BookingFormSection() {
  return (
    <section
      id="booking"
      aria-labelledby="home-booking-heading"
      className="bg-blush py-10 text-plum sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-plum">
              Reserve Your Visit
            </p>
            <h2
              id="home-booking-heading"
              className="mt-3 font-display text-[clamp(1.625rem,1.3rem+1.4vw,2.25rem)] font-medium leading-[1.15] text-plum"
            >
              Book Your Studio{" "}
              <span className="italic">Consultation</span>
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-plum">
              Select your preferred Bangalore branch, treatment, date, and time.
              Our studio team confirms availability and guides your consultation.
            </p>

            <div className="mt-8 space-y-4 rounded-3xl border border-logo-mauve/55 bg-ivory p-6 text-base text-plum">
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-mauve" aria-hidden="true" />
                <span>{siteConfig.hours}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-mauve" aria-hidden="true" />
                <a href={siteConfig.phoneHref} className="font-semibold text-mauve hover:underline">
                  {siteConfig.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 shrink-0 text-mauve" aria-hidden="true" />
                <a
                  href={siteConfig.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  WhatsApp: {siteConfig.whatsappNumber}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-mauve" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:underline"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <BookingForm />
          </div>
        </div>
      </div>
    </section>
  );
}
