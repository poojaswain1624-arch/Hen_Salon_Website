import type { Metadata } from "next";
import { serviceCategories } from "@/data/services";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";

const category = serviceCategories.find(
  (c) => c.slug === "permanent-makeup"
)!;

export const metadata: Metadata = {
  title: "Permanent Makeup",
  description:
    "Consultation-led permanent makeup and undertone pigment mapping at HEN Salon in Kalyan Nagar and Banashankari, Bangalore.",
};

export default function PermanentMakeupServicePage() {
  return (
    <ServiceDetailTemplate
      category={category}
      bookValue="Permanent Makeup"
    />
  );
}
