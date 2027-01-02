export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  brandName: "HEN",
  fullBrandName: "HEN Salon",
  descriptor: "HAIR · EYES · NAILS",
  tagline: "ROOTED IN THAILAND. REFINED FOR INDIA.",
  description:
    "HEN is a hair, eyelash, and nail extension studio in Bangalore offering Remy human hair extensions, eyelash styling, gel nails, permanent makeup, and Korean colour analysis.",
  domain: "https://hensalon.in",
  phone: "9620471719",
  phoneDisplay: "+91 96204 71719",
  phoneHref: "tel:+919620471719",
  whatsappNumber: "919620471719",
  whatsappHref:
    "https://wa.me/919620471719?text=Hello%20HEN%20Salon%2C%20I%20would%20like%20to%20book%20an%20appointment.",
  email: "reachus@hensalon.in",
  hours: "Monday to Sunday, 10 am to 8 pm",
  socials: {
    instagram: {
      handle: "@hen.salon",
      url: "https://www.instagram.com/hen.salon/",
    },
    youtube: {
      handle: "@HENHairEyeNail",
      url: "https://www.youtube.com/@HENHairEyeNail",
    },
  },
  consultationNote:
    "Every service begins with a personal in-studio consultation tailored to your hair, lashes, nails, and skin tone.",
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Packages", href: "/packages" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  serviceSubNavigation: [
    { label: "All Services", href: "/services" },
    { label: "Hair", href: "/services/hair" },
    { label: "Eyelashes", href: "/services/eyelashes" },
    { label: "Nails", href: "/services/nails" },
    { label: "Permanent Makeup", href: "/services/permanent-makeup" },
    { label: "Korean Colour Analysis", href: "/services/korean-colour-analysis" },
  ] satisfies NavItem[],
  legalNavigation: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms", href: "/terms" },
  ] satisfies NavItem[],
} as const;
