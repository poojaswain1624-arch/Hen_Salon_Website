import { ConnectedExperience } from "@/components/three/ConnectedExperience";
import { PackagesAndPricesSection } from "@/components/home/PackagesAndPricesSection";
import { WhyHenSection } from "@/components/home/WhyHenSection";
import { GallerySection } from "@/components/home/GallerySection";
import { BranchesSection } from "@/components/home/BranchesSection";
import { BookingFormSection } from "@/components/home/BookingFormSection";

export default function HomePage() {
  return (
    <>
      <ConnectedExperience />
      <WhyHenSection />
      <PackagesAndPricesSection />
      <GallerySection />
      <BranchesSection />
      <BookingFormSection />
    </>
  );
}
