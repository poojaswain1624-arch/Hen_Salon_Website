import type { Metadata } from "next";
import { serviceCategories } from "@/data/services";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";

const category = serviceCategories.find((c) => c.slug === "eyelashes")!;

export const metadata: Metadata = {
  title: "Eyelash Extensions & Lash Lift",
  description:
    "Classic eyelash extensions from ₹2,499, Volume, Hybrid, 3D/5D extensions, and natural lash lift at HEN Salon Bangalore.",
};

export default function EyelashesServicePage() {
  return (
    <ServiceDetailTemplate
      category={category}
      bookValue="Eyelashes — Classic Extensions (from ₹2,499)"
    />
  );
}
