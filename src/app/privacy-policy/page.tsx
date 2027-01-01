import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for HEN Salon Bangalore covering booking inquiries, personal contact details, and communications.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-mauve py-14 text-ivory sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-ivory">
            Legal
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.25rem,1.5rem+3vw,3.5rem)] font-medium leading-[1.08] text-ivory">
            Privacy Policy
          </h1>
          <p className="mt-3 text-base text-ivory">
            {siteConfig.fullBrandName} · Bangalore
          </p>
        </div>
      </section>

      <section className="bg-ivory py-14 text-plum sm:py-20">
        <div className="mx-auto max-w-4xl space-y-8 px-4 text-base leading-[1.65] text-plum sm:px-6 lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-medium text-plum">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit an appointment request on {siteConfig.domain}, we
              collect the details you provide: your full name, phone number,
              preferred Bangalore studio branch, selected service, and preferred
              appointment date and time.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-plum">
              2. How We Use Your Details
            </h2>
            <p className="mt-2">
              Your contact and booking preferences are used solely to coordinate
              consultations, confirm appointment availability, and respond to
              service inquiries at our Kalyan Nagar or Banashankari studios.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-plum">
              3. Third-Party Links & Maps
            </h2>
            <p className="mt-2">
              Our website includes embedded Google Maps for studio directions
              and external links to Instagram, YouTube, and WhatsApp. Your
              interactions with those third-party platforms are governed by
              their respective privacy policies.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-plum">
              4. Data Protection & Contact
            </h2>
            <p className="mt-2">
              To request updates or deletion of your appointment details, please
              email{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium underline decoration-gold underline-offset-4"
              >
                {siteConfig.email}
              </a>{" "}
              or call {siteConfig.phone} during studio hours ({siteConfig.hours}
              ).
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
