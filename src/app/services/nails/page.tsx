import type { Metadata } from "next";
import { serviceCategories } from "@/data/services";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";

const category = serviceCategories.find((c) => c.slug === "nails")!;

export const metadata: Metadata = {
  title: "Nail Extensions, Gel Polish & Nail Art",
  description:
    "Gel polish from ₹799, sculpted nail extensions, gel extensions, and custom nail art at HEN Salon Bangalore.",
};

export default function NailsServicePage() {
  return (
    <ServiceDetailTemplate
      category={category}
      bookValue="Nails — Gel Polish (from ₹799)"
    />
  );
}
