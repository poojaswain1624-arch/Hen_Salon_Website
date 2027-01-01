import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Check, ChevronRight } from "lucide-react";
import type { ServiceCategory } from "@/data/services";
import { siteConfig } from "@/data/site";

export function ServiceDetailTemplate({
  category,
  bookValue,
  extraSection,
}: {
  category: ServiceCategory;
  bookValue: string;
  extraSection?: ReactNode;
}) {
  return (
    <>
      {/* Hero Band — Deep Mauve */}
      <section className="bg-mauve py-14 text-ivory sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-[13px] font-medium text-ivory"
          >
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link href="/services" className="hover:underline">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold">{category.shortTitle}</span>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-ivory">
                HEN Service Studio
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.25rem,1.5rem+3vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.01em] text-ivory">
                {category.title}
              </h1>
              <p className="mt-4 max-w-[65ch] text-base leading-[1.65] text-ivory sm:text-lg">
                {category.description}
              </p>

              {category.startingPrice && (
                <div className="mt-6 inline-flex flex-col rounded-2xl border border-gold/75 bg-plum-soft px-5 py-3.5">
                  <span className="text-[13px] font-semibold uppercase tracking-[0.12em] text-ivory">
                    Indicative Starting Price
                  </span>
                  <span className="hen-price mt-1 text-2xl text-ivory">
                    {category.startingPrice}
                  </span>
                  <span className="mt-1 text-[13px] text-ivory">
                    {category.priceNote}
                  </span>
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`/book?service=${encodeURIComponent(bookValue)}`}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] bg-ivory px-6 text-base font-semibold tracking-[0.02em] text-mauve transition-colors hover:bg-blush hover:text-plum"
                >
                  Book Your Appointment
                </Link>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] border border-ivory/65 px-6 text-base font-semibold tracking-[0.02em] text-ivory transition-colors hover:bg-ivory hover:text-mauve"
                >
                  Call {siteConfig.phone}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-gold/75 shadow-2xl">
                <Image
                  src={category.photo.src}
                  alt={category.photo.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Treatments Menu — Ivory */}
      <section className="bg-ivory py-16 text-plum sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-mauve">
              Treatments Included
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.625rem,1.3rem+1.4vw,2.25rem)] font-medium leading-[1.15] text-plum">
              {category.tagline}
            </h2>
            <p className="mt-2 text-base text-plum">{category.priceNote}</p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {category.items.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-3xl border border-gold/80 bg-white p-6 shadow-sm"
              >
                <div>
                  <h3 className="font-display text-xl font-medium text-plum">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-base leading-[1.6] text-plum">
                    {item.summary}
                  </p>
                </div>
                <div className="mt-5 border-t border-gold/65 pt-3">
                  <p
                    className={
                      item.indicativePrice
                        ? "hen-price text-lg text-mauve"
                        : "text-[13px] font-semibold uppercase tracking-[0.12em] text-plum"
                    }
                  >
                    {item.indicativePrice ?? "Quoted After Consultation"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {extraSection}

      {/* Consultation Process & Highlights — Petal Tint */}
      <section className="bg-blush py-16 text-plum sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-plum">
              How Your Session Works
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.625rem,1.3rem+1.4vw,2.25rem)] font-medium leading-[1.15] text-plum">
              Your Consultation-Led Experience
            </h2>
            <ol className="mt-6 space-y-4">
              {category.consultationSteps.map((step, i) => (
                <li
                  key={step}
                  className="flex items-start gap-4 rounded-2xl border border-logo-mauve/55 bg-ivory p-4"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] bg-mauve text-[13px] font-semibold tabular-nums text-ivory">
                    0{i + 1}
                  </span>
                  <p className="pt-1 text-base leading-relaxed text-plum">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-gold/65 bg-mauve p-8 text-ivory shadow-lg">
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-ivory">
                  Studio Highlights
                </p>
                <h2 className="mt-2 font-display text-[clamp(1.625rem,1.3rem+1.4vw,2.25rem)] font-medium leading-[1.15] text-ivory">
                  Designed for Natural Finish
                </h2>
                <ul className="mt-6 space-y-3">
                  {category.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-3 text-base text-ivory"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-ivory"
                        aria-hidden="true"
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 border-t border-gold/55 pt-6">
                <Link
                  href={`/book?service=${encodeURIComponent(bookValue)}`}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] bg-ivory px-6 text-base font-semibold tracking-[0.02em] text-mauve transition-colors hover:bg-blush hover:text-plum"
                >
                  Reserve Your Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
