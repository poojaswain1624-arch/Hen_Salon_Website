import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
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
      {/* Hero Band — Plum */}
      <section className="bg-plum py-14 text-ivory sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-ivory/70"
          >
            <Link href="/" className="hover:text-gold">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link href="/services" className="hover:text-gold">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-gold">{category.shortTitle}</span>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                HEN Service Studio
              </p>
              <h1 className="mt-3 font-display text-4xl font-medium tracking-tight text-ivory sm:text-5xl">
                {category.title}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">
                {category.description}
              </p>

              {category.startingPrice && (
                <div className="mt-6 inline-flex flex-col rounded-2xl border border-gold/30 bg-plum-deep/80 px-5 py-3">
                  <span className="text-[11px] uppercase tracking-[0.16em] text-ivory/65">
                    Indicative Starting Price
                  </span>
                  <span className="font-display text-2xl font-medium text-gold">
                    {category.startingPrice}
                  </span>
                  <span className="mt-0.5 text-xs text-ivory/65">
                    {category.priceNote}
                  </span>
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`/book?service=${encodeURIComponent(bookValue)}`}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-gold px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-plum transition-colors hover:bg-gold-bright"
                >
                  <span>Book {category.shortTitle}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex min-h-[48px] items-center rounded-full border border-ivory/30 px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:border-gold hover:text-gold"
                >
                  Call {siteConfig.phone}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-gold/25 shadow-2xl">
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
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-plum/65">
              Treatments Included
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-plum">
              {category.tagline}
            </h2>
            <p className="mt-2 text-sm text-plum/75">{category.priceNote}</p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {category.items.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-3xl border border-plum/15 bg-ivory-soft p-6 shadow-sm"
              >
                <div>
                  <h3 className="font-display text-xl font-medium text-plum">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-plum/80">
                    {item.summary}
                  </p>
                </div>
                <div className="mt-5 border-t border-plum/10 pt-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-plum">
                    {item.indicativePrice ?? "Quoted after consultation"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {extraSection}

      {/* Consultation Process & Highlights — Blush */}
      <section className="bg-blush py-16 text-plum sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-plum/70">
              How Your Session Works
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-plum">
              Your Consultation-Led Experience
            </h2>
            <ol className="mt-6 space-y-4">
              {category.consultationSteps.map((step, i) => (
                <li
                  key={step}
                  className="flex items-start gap-4 rounded-2xl border border-plum/10 bg-ivory-soft p-4"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-plum text-xs font-semibold text-gold">
                    0{i + 1}
                  </span>
                  <p className="pt-1 text-sm leading-relaxed text-plum/85">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-plum/15 bg-plum p-8 text-ivory shadow-lg">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  Studio Highlights
                </p>
                <h2 className="mt-2 font-display text-3xl font-medium text-ivory">
                  Designed for Natural Finish
                </h2>
                <ul className="mt-6 space-y-3">
                  {category.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-3 text-sm text-ivory/85"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 border-t border-ivory/15 pt-6">
                <Link
                  href={`/book?service=${encodeURIComponent(bookValue)}`}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-plum transition-colors hover:bg-gold-bright"
                >
                  <span>Reserve Your Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
