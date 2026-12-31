import { stockPhotos } from "./stockPhotos";

export interface TransformationStep {
  stepNumber: string;
  phase: "Consultation" | "Craft" | "Finishing" | "Reveal";
  title: string;
  image: string;
  alt: string;
}

export interface HeroTransformationService {
  id: string;
  serviceName: string;
  categoryLabel: string;
  headline: string;
  headlineLead: string;
  accentPhrases: [string, string];
  description: string;
  startingPrice?: string;
  priceDisclaimer?: string;
  bookServiceValue: string;
  detailHref: string;
  steps: TransformationStep[];
}

export const heroTransformationJourneys: HeroTransformationService[] = [
  {
    id: "hair",
    serviceName: "Hair",
    categoryLabel: "Bangalore · Hair, Lashes, Nails & Colour",
    headline: "Naturally Enhanced. Professionally Perfected.",
    headlineLead: "Naturally Enhanced.",
    accentPhrases: ["professionally perfected", "tailored to your texture"],
    description:
      "Remy human hair extensions, precision cut and colour, Nanoplasty, Keratin, Botox hair treatment, and restorative hair spa.",
    startingPrice: "From ₹249 per strand",
    priceDisclaimer: "Indicative price; final quote after consultation.",
    bookServiceValue: "Hair — Remy Human Hair Extensions (from ₹249/strand)",
    detailHref: "/services/hair",
    steps: [
      {
        stepNumber: "01",
        phase: "Consultation",
        title: "Blow-Dry & Texture Assessment",
        image: "/images/hen-studio/hair-1.webp",
        alt: "Stylist blow-drying and assessing hair texture at HEN Salon",
      },
      {
        stepNumber: "02",
        phase: "Craft",
        title: "Nourishing Hair Spa & Repair",
        image: "/images/hen-studio/hair-2.webp",
        alt: "Restorative hair spa and conditioning treatment at HEN Salon",
      },
      {
        stepNumber: "03",
        phase: "Reveal",
        title: "Seamless Flowing Waves",
        image: "/images/hen-studio/hair-3.webp",
        alt: "Flowing waves and natural hair volume reveal at HEN Salon",
      },
    ],
  },
  {
    id: "hair-patch",
    serviceName: "Hair Patch",
    categoryLabel: "Custom Non-Surgical Solutions",
    headline: "Bespoke Hair Patch & Natural Blending.",
    headlineLead: "Hair Patch, blended",
    accentPhrases: ["with natural density", "through private consultation"],
    description:
      "Private consultation, custom scalp measurement, breathable natural-density fitting, and precision blending tailored to your hairline.",
    bookServiceValue: "Hair — Hair Patch Consultation",
    detailHref: "/services/hair",
    steps: [
      {
        stepNumber: "01",
        phase: "Consultation",
        title: "Density & Patch Matching",
        image: "/images/hen-studio/hair-patch-1.webp",
        alt: "HEN Salon specialist presenting a natural human hair patch during client consultation",
      },
      {
        stepNumber: "02",
        phase: "Craft",
        title: "Custom Scalp Measurement",
        image: "/images/hen-studio/hair-patch-2.webp",
        alt: "Precision scalp measurement and crown alignment for custom hair patch fitting at HEN Salon",
      },
      {
        stepNumber: "03",
        phase: "Finishing",
        title: "Scissor & Temple Blending",
        image: "/images/hen-studio/hair-patch-3.webp",
        alt: "Stylist trimming and blending hair patch edges into natural sideburns at HEN Salon",
      },
      {
        stepNumber: "04",
        phase: "Reveal",
        title: "Natural Volume & Confidence",
        image: "/images/hen-studio/hair-patch-4.webp",
        alt: "Smiling client after custom hair patch styling and blending at HEN Salon",
      },
    ],
  },
  {
    id: "eyelashes",
    serviceName: "Eyelashes",
    categoryLabel: "Custom Eye Mapping",
    headline: "Featherlight Curl & Natural Fullness.",
    headlineLead: "Featherlight curl &",
    accentPhrases: ["natural lash fullness", "mapped to your eye shape"],
    description:
      "Classic, Hybrid, Volume, and 3D/5D eyelash extensions alongside gentle natural lash lifts mapped to your eye symmetry.",
    startingPrice: "Classic from ₹2,499",
    priceDisclaimer: "Indicative price; final quote after consultation.",
    bookServiceValue: "Eyelashes — Classic Extensions (from ₹2,499)",
    detailHref: "/services/eyelashes",
    steps: [
      {
        stepNumber: "01",
        phase: "Consultation",
        title: "Eye Contour & Lash Mapping",
        image: "/images/hen-studio/lashes-1.webp",
        alt: "Stylist presenting lash curl mapping chart to client at HEN Salon",
      },
      {
        stepNumber: "02",
        phase: "Craft",
        title: "Precision Lash Placement",
        image: "/images/hen-studio/lashes-2.webp",
        alt: "Gentle under-eye prep and eyelash extension styling at HEN Salon",
      },
      {
        stepNumber: "03",
        phase: "Reveal",
        title: "Soft Everyday Lift",
        image: "/images/hen-studio/lashes-3.webp",
        alt: "Natural lifted eyelashes close-up reveal at HEN Salon",
      },
    ],
  },
  {
    id: "nails",
    serviceName: "Nails",
    categoryLabel: "Sculpted Length & Gloss",
    headline: "Mirror-Shine Gel & Refined Nail Art.",
    headlineLead: "Mirror-shine gel &",
    accentPhrases: ["sculpted nail artistry", "refined gloss finishes"],
    description:
      "Sculpted nail extensions, flexible gel extensions, chip-resistant gel polish, and delicate minimalist nail art.",
    startingPrice: "Gel polish from ₹799",
    priceDisclaimer: "Indicative price; final quote after consultation.",
    bookServiceValue: "Nails — Gel Polish (from ₹799)",
    detailHref: "/services/nails",
    steps: [
      {
        stepNumber: "01",
        phase: "Consultation",
        title: "Shade & Shape Swatching",
        image: "/images/hen-studio/nails-1.webp",
        alt: "Client selecting blush and nude nail shades from swatch fan at HEN Salon",
      },
      {
        stepNumber: "02",
        phase: "Craft",
        title: "Fine Gold-Tip Nail Artistry",
        image: "/images/hen-studio/nails-2.webp",
        alt: "Nail technician painting delicate gold-tip gel nail art at HEN Salon",
      },
      {
        stepNumber: "03",
        phase: "Reveal",
        title: "Almond French Perfection",
        image: "/images/hen-studio/nails-3.webp",
        alt: "Finished glossy almond nails with subtle gold tips resting on silk",
      },
    ],
  },
  {
    id: "pmu",
    serviceName: "Permanent Makeup",
    categoryLabel: "Brows & Lip Artistry",
    headline: "Balanced Brows & Effortless Lip Tone.",
    headlineLead: "Balanced brows &",
    accentPhrases: ["effortless daily tone", "golden-ratio symmetry"],
    description:
      "Golden-ratio facial mapping and undertone-matched pigments crafted for soft, natural daily definition.",
    bookServiceValue: "Permanent Makeup",
    detailHref: "/services/permanent-makeup",
    steps: [
      {
        stepNumber: "01",
        phase: "Consultation",
        title: "Golden-Ratio Brow Mapping",
        image: "/images/hen-studio/pmu-1.webp",
        alt: "Artist measuring brow symmetry with golden caliper at HEN Salon",
      },
      {
        stepNumber: "02",
        phase: "Craft",
        title: "Precision Pigment Strokes",
        image: "/images/hen-studio/pmu-2.webp",
        alt: "Fine permanent makeup brow detailing at HEN Salon",
      },
      {
        stepNumber: "03",
        phase: "Reveal",
        title: "Soft Natural Definition",
        image: "/images/hen-studio/pmu-3.webp",
        alt: "Natural brow and lip permanent makeup finish at HEN Salon",
      },
    ],
  },
  {
    id: "colour-analysis",
    serviceName: "Korean Colour Analysis",
    categoryLabel: "Seasonal Palette Consultation",
    headline: "Shades Curated for Your Undertone.",
    headlineLead: "Discover the shades",
    accentPhrases: ["made for your undertone", "seasonal palette harmony"],
    description:
      "Identify your Spring, Summer, Autumn, or Winter seasonal palette to harmonize hair colour, nails, and makeup.",
    startingPrice: "₹1,999",
    priceDisclaimer: "Indicative price; seasonal palettes for salon approval.",
    bookServiceValue: "Korean Colour Analysis (₹1,999)",
    detailHref: "/services/korean-colour-analysis",
    steps: [
      {
        stepNumber: "01",
        phase: "Consultation",
        title: "Undertone Swatch Comparison",
        image: "/images/hen-studio/colour-1.webp",
        alt: "Korean colour analyst comparing skin tone swatches at HEN Salon",
      },
      {
        stepNumber: "02",
        phase: "Craft",
        title: "Seasonal Fabric Draping",
        image: "/images/hen-studio/colour-2.webp",
        alt: "Seasonal colour fabric draping consultation at HEN Salon",
      },
      {
        stepNumber: "03",
        phase: "Reveal",
        title: "Your Signature Palette",
        image: "/images/hen-studio/colour-3.webp",
        alt: "Client holding matched Korean seasonal colour fan at HEN Salon",
      },
    ],
  },
  {
    id: "spa",
    serviceName: "Skin & Body",
    categoryLabel: "Facials, Glass Skin & Spa",
    headline: "Luminous Skin & Restorative Calm.",
    headlineLead: "Luminous skin &",
    accentPhrases: ["restorative studio calm", "Korean glass skin care"],
    description:
      "Korean glass skin facials, tailored skincare rituals, and relaxing massage and body care in Bangalore.",
    bookServiceValue:
      "Other — Facials / Korean Glass Skin / Massage & Body Treatment",
    detailHref: "/services",
    steps: [
      {
        stepNumber: "01",
        phase: "Consultation",
        title: "Custom Serum & Skin Care",
        image: "/images/hen-studio/spa-1.webp",
        alt: "Skincare serum consultation inside HEN Salon suite",
      },
      {
        stepNumber: "02",
        phase: "Craft",
        title: "Warm Stone Body Therapy",
        image: "/images/hen-studio/spa-2.webp",
        alt: "Restorative hot-stone massage and body treatment at HEN Salon",
      },
      {
        stepNumber: "03",
        phase: "Reveal",
        title: "Radiant Post-Studio Glow",
        image: "/images/hen-studio/spa-3.webp",
        alt: "Relaxed client glowing after facial and body care at HEN Salon",
      },
    ],
  },
];

export interface ConnectedStoryStage {
  id: string;
  stepNumber: string;
  serviceName: string;
  categoryLabel: string;
  headline: string;
  description: string;
  startingPrice?: string;
  priceDisclaimer?: string;
  bookServiceValue: string;
  detailHref: string;
  staticImage: {
    src: string;
    alt: string;
  };
}

export const connectedStoryStages: ConnectedStoryStage[] = [
  {
    id: "stage-intro",
    stepNumber: "01",
    serviceName: "HEN Studio",
    categoryLabel: "Bangalore · Kalyan Nagar & Banashankari",
    headline: "Naturally Enhanced. Professionally Perfected.",
    description:
      "A boutique hair, eyelash, and nail extension studio where every strand, lash, and shade is tailored through unhurried consultation.",
    bookServiceValue: "General Studio Consultation",
    detailHref: "/services",
    staticImage: {
      src: stockPhotos.studio.src,
      alt: stockPhotos.studio.alt,
    },
  },
  {
    id: "stage-hair",
    stepNumber: "02",
    serviceName: "Hair",
    categoryLabel: "Remy Extensions & Hair Treatments",
    headline: "Fine Flowing Strands & Restorative Care",
    description:
      "Remy human hair extensions, cut and styling, colour, Nanoplasty, Keratin, Botox hair treatment, and nourishing hair spa.",
    startingPrice: "From ₹249 per strand",
    priceDisclaimer: "Indicative price; final quote after consultation.",
    bookServiceValue: "Hair — Remy Human Hair Extensions (from ₹249/strand)",
    detailHref: "/services/hair",
    staticImage: {
      src: stockPhotos.hair.src,
      alt: stockPhotos.hair.alt,
    },
  },
  {
    id: "stage-eyelashes",
    stepNumber: "03",
    serviceName: "Eyelashes",
    categoryLabel: "Custom Eye Mapping",
    headline: "Featherlight Curl & Dimensional Volume",
    description:
      "Classic, Hybrid, Volume, and 3D/5D eyelash extensions alongside gentle natural lash lifts mapped to your eye symmetry.",
    startingPrice: "Classic from ₹2,499",
    priceDisclaimer: "Indicative price; final quote after consultation.",
    bookServiceValue: "Eyelashes — Classic Extensions (from ₹2,499)",
    detailHref: "/services/eyelashes",
    staticImage: {
      src: stockPhotos.eyelashes.src,
      alt: stockPhotos.eyelashes.alt,
    },
  },
  {
    id: "stage-nails",
    stepNumber: "04",
    serviceName: "Nails",
    categoryLabel: "Sculpted Length & Gloss",
    headline: "Mirror-Shine Gel & Refined Nail Art",
    description:
      "Durable nail extensions, flexible gel extensions, chip-resistant gel polish, and bespoke minimalist or occasion nail art.",
    startingPrice: "Gel polish from ₹799",
    priceDisclaimer: "Indicative price; final quote after consultation.",
    bookServiceValue: "Nails — Gel Polish (from ₹799)",
    detailHref: "/services/nails",
    staticImage: {
      src: stockPhotos.nails.src,
      alt: stockPhotos.nails.alt,
    },
  },
  {
    id: "stage-pmu",
    stepNumber: "05",
    serviceName: "Permanent Makeup",
    categoryLabel: "Brows & Lip Artistry",
    headline: "Softly Defined Brows & Balanced Lip Tone",
    description:
      "Precision brow and lip enhancement mapped in fine lines and undertone-matched pigments for effortless daily grace.",
    bookServiceValue: "Permanent Makeup",
    detailHref: "/services/permanent-makeup",
    staticImage: {
      src: stockPhotos.lipArtistry.src,
      alt: stockPhotos.lipArtistry.alt,
    },
  },
  {
    id: "stage-colour-analysis",
    stepNumber: "06",
    serviceName: "Korean Colour Analysis",
    categoryLabel: "Seasonal Palette · For Salon Approval",
    headline: "Discover the Hues Made for Your Undertone",
    description:
      "A guided seasonal palette session identifying Spring, Summer, Autumn, or Winter tones for hair colour, nails, and makeup.",
    startingPrice: "₹1,999",
    priceDisclaimer: "3D wheel & seasonal palettes marked for salon approval.",
    bookServiceValue: "Korean Colour Analysis (₹1,999)",
    detailHref: "/services/korean-colour-analysis",
    staticImage: {
      src: stockPhotos.colourAnalysis.src,
      alt: stockPhotos.colourAnalysis.alt,
    },
  },
  {
    id: "stage-finale",
    stepNumber: "07",
    serviceName: "Book Your Visit",
    categoryLabel: "Monday to Sunday · 10 am to 8 pm",
    headline: "Visit HEN in Kalyan Nagar or Banashankari",
    description:
      "Ready for your consultation? Reserve a slot at your preferred Bangalore studio or explore our packages and full service menu below.",
    bookServiceValue: "General Studio Consultation",
    detailHref: "/book",
    staticImage: {
      src: stockPhotos.hairStyling.src,
      alt: stockPhotos.hairStyling.alt,
    },
  },
];

export const homeSectionsData = {
  indicativePricing: [
    {
      service: "Remy Human Hair Extensions",
      category: "Hair Studio",
      price: "From ₹249 / strand",
      note: "Exact strand count and blend confirmed in consultation.",
      href: "/services/hair",
    },
    {
      service: "Classic Eyelash Extensions",
      category: "Eyelash Studio",
      price: "From ₹2,499",
      note: "Hybrid, Volume, 3D/5D & Lash Lift quoted on consultation.",
      href: "/services/eyelashes",
    },
    {
      service: "Gel Polish",
      category: "Nail Studio",
      price: "From ₹799",
      note: "Nail extensions, gel extensions & art quoted on consultation.",
      href: "/services/nails",
    },
    {
      service: "Korean Colour Analysis",
      category: "Colour Consultation",
      price: "₹1,999",
      note: "Seasonal undertone and shade guide for hair, nails & makeup.",
      href: "/services/korean-colour-analysis",
    },
  ],
  packageThemes: [
    {
      title: "Hair Extension & Smoothing Pairing",
      audience: "Customised During Consultation",
      summary:
        "Combine Remy human hair extensions with Keratin, Nanoplasty, or Botox hair treatment tailored to your hair length and density.",
      includes: ["Consultation & shade match", "Treatment + strand planning", "Aftercare styling advice"],
      bookValue: "Hair — Remy Human Hair Extensions (from ₹249/strand)",
    },
    {
      title: "Eye & Nail Studio Duo",
      audience: "Customised During Consultation",
      summary:
        "Coordinate Classic, Hybrid, or Volume eyelash extensions with gel extensions or high-gloss gel polish in one relaxed studio visit.",
      includes: ["Eye-shape lash mapping", "Nail prep & gel finish", "Final price confirmed in-studio"],
      bookValue: "Eyelashes — Classic Extensions (from ₹2,499)",
    },
    {
      title: "Colour Analysis & Radiance Session",
      audience: "Customised During Consultation",
      summary:
        "Pair Korean Colour Analysis (₹1,999) with custom hair colour, Korean Glass Skin facial, or permanent makeup planning.",
      includes: ["Seasonal undertone mapping", "Shade coordination", "Personalised treatment roadmap"],
      bookValue: "Korean Colour Analysis (₹1,999)",
    },
  ],
  whyHen: [
    {
      title: "Consultation-First Precision",
      description:
        "Every appointment begins with assessing your hair texture, lash strength, nail health, or skin undertone so final pricing and suitability are always transparent.",
    },
    {
      title: "Naturally Enhanced Results",
      description:
        "True to our motto — Naturally Enhanced. Professionally Perfected. — we craft seamless movement and balanced proportions that feel unmistakably yours.",
    },
    {
      title: "Two Bangalore Studios, Open Daily",
      description:
        "Conveniently located in Kalyan Nagar (HRBR Layout 1st Block) and Banashankari 6th Stage (80ft Road, Gubbalala), open Monday to Sunday from 10 am to 8 pm.",
    },
    {
      title: "Complete Beauty Under One Roof",
      description:
        "From Remy hair extensions, lashes, and gel nails to permanent makeup, Korean colour analysis, facials, and Korean glass skin care.",
    },
  ],
  gallery: [
    {
      src: "/images/instagram/ig-december-nails.webp",
      alt: "Glossy French and blush gel nail extensions crafted at HEN Salon Bangalore",
      category: "Nails Studio · @hen.salon",
      title: "Custom Gel & Nail Art",
      shortcode: "DhQIt5hyIKU",
      instagramUrl: "https://www.instagram.com/hen.salon/reel/DhQIt5hyIKU/",
    },
    {
      src: "/images/instagram/ig-hair-colour.webp",
      alt: "Global brown hair colour wash and gloss session at HEN Salon Bangalore",
      category: "Hair Colour · @hen.salon",
      title: "Global Hair Colour & Shine",
      shortcode: "DhVN8kYyESx",
      instagramUrl: "https://www.instagram.com/hen.salon/reel/DhVN8kYyESx/",
    },
    {
      src: "/images/instagram/ig-eyelashes-varieties.webp",
      alt: "Eyelash extension styles and custom curl options at HEN Salon Bangalore",
      category: "Eyelash Studio · @hen.salon",
      title: "Custom Lash Extensions",
      shortcode: "Dfwo9zdyWGg",
      instagramUrl: "https://www.instagram.com/hen.salon/reel/Dfwo9zdyWGg/",
    },
    {
      src: "/images/instagram/ig-hair-patch.webp",
      alt: "Non-surgical custom hair patch fitting in studio at HEN Salon Bangalore",
      category: "Hair Patch · @hen.salon",
      title: "Hair Patch Transformation",
      shortcode: "De8mDMKSv3K",
      instagramUrl: "https://www.instagram.com/hen.salon/reel/De8mDMKSv3K/",
    },
    {
      src: "/images/instagram/ig-celebrity-visit.webp",
      alt: "Celebrity guest S Sreesanth visiting HEN Salon Bangalore",
      category: "Studio Guest · @hen.salon",
      title: "Hosted at HEN Bangalore",
      shortcode: "DhNiqzyNEGr",
      instagramUrl: "https://www.instagram.com/hen.salon/reel/DhNiqzyNEGr/",
    },
    {
      src: "/images/instagram/ig-hair-extensions.webp",
      alt: "Remy human hair extensions blending before and after at HEN Salon",
      category: "Hair Extensions · @hen.salon",
      title: "Seamless Hair Extensions",
      shortcode: "Df6LpLlv0Ol",
      instagramUrl: "https://www.instagram.com/shelly_lather/reel/Df6LpLlv0Ol/",
    },
    {
      src: "/images/instagram/ig-nails-studio.webp",
      alt: "Bold custom-length nail art showcase at HEN Salon Kammanahalli & Banashankari",
      category: "Nail Studio · @hen.salon",
      title: "Sculpted Statement Nails",
      shortcode: "Df7KIV1yI-T",
      instagramUrl: "https://www.instagram.com/hen.salon/reel/Df7KIV1yI-T/",
    },
    {
      src: "/images/instagram/ig-banashankari-colour.webp",
      alt: "Hair colour transformation at HEN Salon Banashankari branch",
      category: "Banashankari · @hen.salon",
      title: "Glossy Hair Transformation",
      shortcode: "DfhQYZuzem9",
      instagramUrl: "https://www.instagram.com/dekahritika_/reel/DfhQYZuzem9/",
    },
    {
      src: "/images/instagram/ig-pamper-nails-hair.webp",
      alt: "Custom manicure and patterned gel nail extensions at HEN Salon",
      category: "Client Look · @hen.salon",
      title: "Studio Pamper & Nails",
      shortcode: "DhfKKbpypTr",
      instagramUrl: "https://www.instagram.com/shakynah_rao/reel/DhfKKbpypTr/",
    },
    {
      src: "/images/instagram/ig-christmas-nails.webp",
      alt: "Client showcasing almond nail extensions at HEN Salon Bangalore",
      category: "Nail Extensions · @hen.salon",
      title: "Almond Gel Extensions",
      shortcode: "DhW2NJ0gAwT",
      instagramUrl: "https://www.instagram.com/nooranizamx/reel/DhW2NJ0gAwT/",
    },
  ],
};
