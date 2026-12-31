export interface StockPhoto {
  src: string;
  alt: string;
  category: string;
  sourceUrl: string;
  license: string;
  creator?: string;
}

export const stockPhotos: Record<string, StockPhoto> = {
  hair: {
    src: "/images/hair.jpg",
    alt: "Woman smiling in a sunlit hair styling salon chair",
    category: "Hair Studio",
    sourceUrl: "https://unsplash.com/photos/1595475716260-0f2c35f5a40f",
    license: "Unsplash License",
  },
  hairStyling: {
    src: "/images/hair-styling.jpg",
    alt: "Stylist working on long hair inside a minimalist salon studio",
    category: "Hair Extensions & Styling",
    sourceUrl: "https://unsplash.com/photos/1746723375184-5f537d2e6f31",
    license: "Unsplash License",
  },
  eyelashes: {
    src: "/images/eyelashes.jpg",
    alt: "Close-up of natural-looking curled eyelashes",
    category: "Eyelashes",
    sourceUrl:
      "https://www.rawpixel.com/image/5921506/free-public-domain-cc0-photo",
    license: "CC0 Public Domain",
  },
  nails: {
    src: "/images/nails.jpg",
    alt: "Nail technician applying deep plum gel polish",
    category: "Nails",
    sourceUrl: "https://unsplash.com/photos/1457972729786-0411a3b2b626",
    license: "Unsplash License",
  },
  nailsArt: {
    src: "/images/nails-art.jpg",
    alt: "Minimalist blush and neutral nail polish shades",
    category: "Nail Art",
    sourceUrl: "https://unsplash.com/photos/1602585578130-c9076e09330d",
    license: "Unsplash License",
  },
  pmu: {
    src: "/images/pmu.jpg",
    alt: "Makeup artistry detail with mirror and precision brush",
    category: "Permanent Makeup",
    sourceUrl: "https://unsplash.com/photos/1583241800967-3b926edea1f2",
    license: "Unsplash License",
  },
  lipArtistry: {
    src: "/images/lip-artistry.jpg",
    alt: "Precision lip colour application in studio lighting",
    category: "Lip & Brow Artistry",
    sourceUrl: "https://www.flickr.com/photos/135396164@N05/35546666932",
    license: "CC0 (freestocks.org)",
    creator: "freestocks.org",
  },
  colourAnalysis: {
    src: "/images/colour-analysis.jpg",
    alt: "Curated rose, plum, and warm neutral cosmetic colour palette",
    category: "Korean Colour Analysis",
    sourceUrl: "https://www.flickr.com/photos/135396164@N05/32111986214",
    license: "CC0 (freestocks.org)",
    creator: "freestocks.org",
  },
  studio: {
    src: "/images/studio.jpg",
    alt: "Contemporary luxury salon styling stations and mirrors",
    category: "Studio Interior",
    sourceUrl: "https://unsplash.com/photos/1560066984-138dadb4c035",
    license: "Unsplash License",
  },
  skincare: {
    src: "/images/skincare.jpg",
    alt: "Relaxing facial mask and glowing skincare treatment",
    category: "Facials & Glass Skin",
    sourceUrl: "https://www.flickr.com/photos/146621731@N03/33884380108",
    license: "CC0 (alinesilvahold)",
    creator: "alinesilvahold",
  },
};
