import type { Metadata } from "next";
import { serviceCategories } from "@/data/services";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";

const category = serviceCategories.find((c) => c.slug === "eyelashes")!;

export const metadata: Metadata = {
  title: "Eyelash Extensions & Lash Lift",
  description:
    "Classic, Volume, Hybrid, and 3D/5D eyelash extensions alongside natural lash lifts at HEN Salon Bangalore.",
};

export default function EyelashesServicePage() {
  return (
    <ServiceDetailTemplate
      category={category}
      bookValue="Eyelashes — Classic Extensions"
    />
  );
}
