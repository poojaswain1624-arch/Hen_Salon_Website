import { siteConfig } from "@/data/site";
import { branches } from "@/data/branches";

export function LocalBusinessJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": branches.map((branch) => ({
      "@type": "BeautySalon",
      "@id": `${siteConfig.domain}/#${branch.id}`,
      name: branch.name,
      url: siteConfig.domain,
      telephone: `+91${branch.phone}`,
      email: siteConfig.email,
      slogan: siteConfig.tagline,
      address: {
        "@type": "PostalAddress",
        streetAddress: branch.locality,
        addressLocality: branch.city,
        addressRegion: "KA",
        postalCode: branch.postalCode,
        addressCountry: "IN",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "10:00",
          closes: "20:00",
        },
      ],
      sameAs: [
        siteConfig.socials.instagram.url,
        siteConfig.socials.youtube.url,
      ],
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
