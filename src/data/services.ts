import { stockPhotos, type StockPhoto } from "./stockPhotos";

export interface ServiceItem {
  name: string;
  summary: string;
  indicativePrice?: string;
}

export interface ServiceCategory {
  id: string;
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  tagline: string;
  startingPrice?: string;
  priceNote: string;
  photo: StockPhoto;
  description: string;
  items: ServiceItem[];
  highlights: string[];
  consultationSteps: string[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "hair",
    slug: "hair",
    href: "/services/hair",
    title: "Hair Studio & Remy Extensions",
    shortTitle: "Hair",
    tagline: "Length, movement, and restorative care tailored to your texture.",
    startingPrice: "From ₹249 per strand",
    priceNote: "Indicative starting price for hair extensions; final price after consultation.",
    photo: stockPhotos.hair,
    description:
      "From precision cuts and custom colour to Nanoplasty, Keratin, Botox hair treatment, hair spa, and Remy human hair extensions blended to match your natural tone and density.",
    items: [
      {
        name: "Remy Human Hair Extensions",
        summary:
          "Seamless length and natural volume using Remy human hair matched during consultation.",
        indicativePrice: "From ₹249 per strand",
      },
      {
        name: "Hair Patch",
        summary:
          "Custom-measured non-surgical hair patch fitting and temple blending tailored during a private studio consultation.",
      },
      {
        name: "Cut & Styling",
        summary:
          "Tailored haircuts and effortless blow-dry styling designed for your face shape.",
      },
      {
        name: "Colour",
        summary:
          "Dimensional colour, soft highlights, root touch-ups, and tone-matched global shades.",
      },
      {
        name: "Nanoplasty",
        summary:
          "Smoothing treatment crafted for frizz control, softness, and luminous movement.",
      },
      {
        name: "Hair Spa",
        summary:
          "Restorative scalp and strand nourishment ritual for hydration and bounce.",
      },
      {
        name: "Keratin",
        summary:
          "Smoothing keratin service to tame texture and streamline daily styling.",
      },
      {
        name: "Botox Hair Treatment",
        summary:
          "Intensive conditioning care for dry, brittle, or heat-stressed hair.",
      },
      {
        name: "Advanced Treatments",
        summary:
          "Targeted scalp and hair therapies recommended following an in-studio assessment.",
      },
    ],
    highlights: [
      "Strand-by-strand colour and texture matching",
      "Consultation-first treatment planning",
      "Available at Kalyan Nagar & Banashankari studios",
    ],
    consultationSteps: [
      "Assess natural hair density, porosity, and shade undertone",
      "Confirm treatment scope or exact strand count and indicative pricing",
      "Precision application, blending, and aftercare styling guidance",
    ],
  },
  {
    id: "eyelashes",
    slug: "eyelashes",
    href: "/services/eyelashes",
    title: "Eyelash Extensions & Lash Lift",
    shortTitle: "Eyelashes",
    tagline: "Featherlight curl and custom fullness mapped to your eye shape.",
    startingPrice: "Classic from ₹2,499",
    priceNote: "Indicative starting price; final price after consultation.",
    photo: stockPhotos.eyelashes,
    description:
      "Lightweight lash artistry ranging from subtle everyday Classic sets to Hybrid, Volume, 3D/5D extensions, and gentle natural lash lifts.",
    items: [
      {
        name: "Classic Eyelash Extensions",
        summary:
          "One-to-one lash placement for clean definition and effortless everyday polish.",
        indicativePrice: "From ₹2,499",
      },
      {
        name: "Volume Eyelash Extensions",
        summary:
          "Multi-lash featherlight fans crafted for plush, soft density.",
      },
      {
        name: "Hybrid Eyelash Extensions",
        summary:
          "A balanced blend of Classic and Volume lashes for airy texture.",
      },
      {
        name: "3D / 5D Extensions",
        summary:
          "Layered dimensional fans tailored for depth without heaviness.",
      },
      {
        name: "Lash Lift",
        summary:
          "Subtle upward curl for your natural lashes with low-maintenance hold.",
      },
    ],
    highlights: [
      "Custom curl, length, and eye-shape mapping",
      "Weightless, comfort-focused isolation",
      "Lash-health consultation before every set",
    ],
    consultationSteps: [
      "Evaluate eye contour and natural lash strength",
      "Select curl profile, length map, and Classic, Hybrid, Volume, or 3D/5D finish",
      "Relaxed studio application with aftercare brushing guidance",
    ],
  },
  {
    id: "nails",
    slug: "nails",
    href: "/services/nails",
    title: "Nail Extensions & Artistry",
    shortTitle: "Nails",
    tagline: "Glossy precision, balanced structure, and bespoke nail art.",
    startingPrice: "Gel polish from ₹799",
    priceNote: "Indicative starting price; final price after consultation.",
    photo: stockPhotos.nails,
    description:
      "Detailed cuticle care, sculpted extensions, flexible gel extensions, high-shine gel polish, and custom nail art created around your hands and personal style.",
    items: [
      {
        name: "Gel Polish",
        summary:
          "Chip-resistant, mirror-gloss colour cured for smooth, lasting wear.",
        indicativePrice: "From ₹799",
      },
      {
        name: "Extensions",
        summary:
          "Custom shapes and lengths proportioned to flatter your fingers.",
      },
      {
        name: "Gel Extensions",
        summary:
          "Lightweight, flexible sculpted length with a smooth natural apex.",
      },
      {
        name: "Nail Art",
        summary:
          "Minimalist accents, French tips, soft shimmer, and bespoke occasion designs.",
      },
    ],
    highlights: [
      "Hygiene-first prep and gentle shaping",
      "Shades curated to complement your undertone",
      "Custom shapes and mirror-gloss finishes",
    ],
    consultationSteps: [
      "Review natural nail condition and preferred shape and length",
      "Select gel shade or custom nail art design and confirm pricing",
      "Precision prep, sculpting, curing, and cuticle nourishment",
    ],
  },
  {
    id: "permanent-makeup",
    slug: "permanent-makeup",
    href: "/services/permanent-makeup",
    title: "Permanent Makeup",
    shortTitle: "Permanent Makeup",
    tagline: "Soft, natural-looking enhancement designed around your features.",
    priceNote: "Pricing and suitability confirmed after an in-studio consultation.",
    photo: stockPhotos.lipArtistry,
    description:
      "Precision semi-permanent cosmetic artistry tailored to complement your natural bone structure, undertone, and everyday aesthetic.",
    items: [
      {
        name: "Consultation-Led Permanent Makeup",
        summary:
          "Facial mapping, undertone pigment selection, and tailored enhancement planning before any session.",
      },
    ],
    highlights: [
      "Undertone-aware pigment matching",
      "Detailed brow and lip mapping prior to procedure",
      "Step-by-step healing and aftercare guidance",
    ],
    consultationSteps: [
      "One-on-one facial proportion, brow, and lip undertone assessment",
      "Custom pigment preview and suitability check",
      "Precision studio session and structured aftercare plan",
    ],
  },
  {
    id: "korean-colour-analysis",
    slug: "korean-colour-analysis",
    href: "/services/korean-colour-analysis",
    title: "Korean Colour Analysis",
    shortTitle: "Korean Colour Analysis",
    tagline: "Discover the seasonal shades that naturally illuminate your complexion.",
    startingPrice: "₹1,999",
    priceNote: "Indicative price; final scope confirmed during consultation.",
    photo: stockPhotos.colourAnalysis,
    description:
      "A structured Korean seasonal palette consultation evaluating undertone, contrast, hair colour, and flattering makeup hues so every beauty choice harmonizes effortlessly.",
    items: [
      {
        name: "Korean Colour Analysis Consultation",
        summary:
          "Personal seasonal palette discovery to guide your hair colour, nail shades, makeup, and styling.",
        indicativePrice: "₹1,999",
      },
    ],
    highlights: [
      "Spring, Summer, Autumn & Winter seasonal mapping",
      "Directly informs hair colour & beauty shade choices",
      "Interactive 3D seasonal wheel preview (for salon approval)",
    ],
    consultationSteps: [
      "Assess natural skin undertone, contrast level, and eye/hair depth",
      "Compare warm vs. cool and muted vs. clear seasonal tonal families",
      "Receive tailored recommendations for hair colour, nails, and makeup",
    ],
  },
];

export interface AdditionalTreatmentGroup {
  id: string;
  title: string;
  summary: string;
  photo: StockPhoto;
  items: ServiceItem[];
}

export const additionalTreatments: AdditionalTreatmentGroup = {
  id: "other",
  title: "Facials, Korean Glass Skin & Body Care",
  summary:
    "Restorative skin and relaxation rituals available alongside your hair, eyelash, and nail sessions.",
  photo: stockPhotos.skincare,
  items: [
    {
      name: "Facials",
      summary: "Customized facial treatments tailored after evaluating your skin needs.",
    },
    {
      name: "Korean Glass Skin",
      summary:
        "Hydration-focused radiance ritual designed for luminous, dewy skin clarity.",
    },
    {
      name: "Massage & Body Treatment",
      summary:
        "Relaxing massage and body care services for renewal and calm.",
    },
  ],
};

export const bookingServiceOptions: string[] = [
  "Hair — Remy Human Hair Extensions (from ₹249/strand)",
  "Hair — Hair Patch Consultation",
  "Hair — Cut & Styling / Colour",
  "Hair — Nanoplasty / Keratin / Botox / Hair Spa",
  "Eyelashes — Classic Extensions (from ₹2,499)",
  "Eyelashes — Volume / Hybrid / 3D-5D / Lash Lift",
  "Nails — Gel Polish (from ₹799)",
  "Nails — Extensions / Gel Extensions / Nail Art",
  "Permanent Makeup",
  "Korean Colour Analysis (₹1,999)",
  "Other — Facials / Korean Glass Skin / Massage & Body Treatment",
  "General Studio Consultation",
];
