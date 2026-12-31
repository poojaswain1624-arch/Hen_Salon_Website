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
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-plum/70">
              Reserve Your Visit
            </p>
            <h2
              id="home-booking-heading"
              className="mt-3 font-display text-3xl font-medium tracking-tight text-plum sm:text-4xl"
            >
              Book Your Studio Consultation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-plum/85">
              Select your preferred Bangalore branch, treatment, date, and time.
              Our studio team confirms availability and guides your consultation.
            </p>

            <div className="mt-8 space-y-4 rounded-3xl border border-plum/15 bg-ivory-soft/90 p-6 text-sm">
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-plum/70" aria-hidden="true" />
                <span>{siteConfig.hours}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-plum/70" aria-hidden="true" />
                <a href={siteConfig.phoneHref} className="font-medium hover:underline">
                  {siteConfig.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 shrink-0 text-plum/70" aria-hidden="true" />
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
                <Mail className="h-4 w-4 shrink-0 text-plum/70" aria-hidden="true" />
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
