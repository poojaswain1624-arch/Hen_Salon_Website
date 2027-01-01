import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions for appointments, consultation-based pricing, and website use at HEN Salon Bangalore.",
};

export default function TermsPage() {
  return (
    <>
      <section className="bg-mauve py-14 text-ivory sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-ivory">
            Legal
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.25rem,1.5rem+3vw,3.5rem)] font-medium leading-[1.08] text-ivory">
            Terms & Conditions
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
              1. Indicative Pricing & Consultations
            </h2>
            <p className="mt-2">
              {siteConfig.pricingDisclaimer} Services such as Remy human hair
              extensions, eyelash extensions, nail extensions, permanent makeup,
              and skin treatments depend on individual assessment, strand or set
              requirements, and suitability checked in person.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-plum">
              2. Appointment Requests
            </h2>
            <p className="mt-2">
              Submitting the online booking form records an appointment request
              for our Kalyan Nagar or Banashankari studios. Final slot
              confirmation is provided by our desk team during operating hours (
              {siteConfig.hours}).
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-plum">
              3. Studio Suitability & Care
            </h2>
            <p className="mt-2">
              For your comfort and safety, stylists and technicians reserve the
              right to recommend an alternative care step or postpone a
              treatment if hair, lash, nail, or skin conditions require prior
              recovery.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-plum">
              4. Inquiries
            </h2>
            <p className="mt-2">
              Questions regarding these terms may be sent to{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium underline decoration-gold underline-offset-4"
              >
                {siteConfig.email}
              </a>{" "}
              or by calling {siteConfig.phone}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
