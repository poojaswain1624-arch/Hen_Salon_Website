import type { Metadata } from "next";
import { serviceCategories } from "@/data/services";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { ColourWheelLoader } from "@/components/three/ColourWheelLoader";

const category = serviceCategories.find(
  (c) => c.slug === "korean-colour-analysis"
)!;

export const metadata: Metadata = {
  title: "Korean Colour Analysis (₹1,999)",
  description:
    "Korean Colour Analysis in Bangalore (₹1,999). Discover your Spring, Summer, Autumn, or Winter seasonal palette for hair, nails, and makeup.",
};

const SEASON_DETAILS = [
  {
    name: "Spring",
    tone: "Warm & Clear",
    swatches: ["#F6D7B8", "#E9A98A", "#D9B46F", "#E68D77"],
  },
  {
    name: "Summer",
    tone: "Cool & Soft",
    swatches: ["#E9D6DF", "#C9A3B8", "#B7BED1", "#D8C2C6"],
  },
  {
    name: "Autumn",
    tone: "Warm & Rich",
    swatches: ["#D9A47E", "#B66F52", "#8E5A46", "#C89D66"],
  },
  {
    name: "Winter",
    tone: "Cool & Vivid",
    swatches: ["#2A1520", "#7D2C4D", "#C8C6D7", "#E3C08D"],
  },
];

export default function KoreanColourAnalysisPage() {
  const wheelBand = (
    <section className="bg-blush py-16 text-plum sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <ColourWheelLoader />
        </div>
        <div className="lg:col-span-7">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-plum">
            Seasonal Palette Guide · Marked For Salon Approval
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.625rem,1.3rem+1.4vw,2.25rem)] font-medium leading-[1.15] text-plum">
            Four Seasonal Tonal Families
          </h2>
          <p className="mt-3 text-base leading-[1.65] text-plum">
            Explore how warm, cool, muted, and vivid palettes correspond to your
            natural complexion. Seasonal swatches shown here are preview guides
            marked for salon approval.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {SEASON_DETAILS.map((season) => (
              <div
                key={season.name}
                className="rounded-2xl border border-logo-mauve/55 bg-ivory p-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg text-plum">
                    {season.name}
                  </h3>
                  <span className="text-[13px] font-semibold uppercase tracking-[0.12em] text-mauve">
                    {season.tone}
                  </span>
                </div>
                <div className="mt-3 flex gap-2">
                  {season.swatches.map((hex) => (
                    <span
                      key={hex}
                      className="h-7 w-7 rounded-full border border-plum/25"
                      style={{ backgroundColor: hex }}
                      aria-label={`${season.name} palette swatch ${hex}`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <ServiceDetailTemplate
      category={category}
      bookValue="Korean Colour Analysis (₹1,999)"
      extraSection={wheelBand}
    />
  );
}
