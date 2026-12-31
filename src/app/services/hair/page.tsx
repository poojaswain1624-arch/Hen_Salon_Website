import type { Metadata } from "next";
import { serviceCategories } from "@/data/services";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";

const category = serviceCategories.find((c) => c.slug === "hair")!;

export const metadata: Metadata = {
  title: "Hair Studio & Remy Hair Extensions",
  description:
    "Hair extensions from ₹249 per strand, cut and styling, colour, Nanoplasty, hair spa, Keratin, and Botox hair treatment at HEN Salon Bangalore.",
};

export default function HairServicePage() {
  return (
    <ServiceDetailTemplate
      category={category}
      bookValue="Hair — Remy Human Hair Extensions (from ₹249/strand)"
    />
  );
}
