export interface StudioService {
  id: string;
  title: string;
  pillar: "mens" | "bridal" | "occasion";
  description: string;
  highlights: string[];
}

export interface SignatureLook {
  id: string;
  title: string;
  category: "bridal" | "mens" | "occasion" | "hairstyling";
  subtitle: string;
  caption: string;
  tags: string[];
}

export const STUDIO_INFO = {
  name: "SS Hair Studio",
  academyName: "The Dream Unisex Salon & Academy",
  artistName: "Vipin Shreewas",
  handle: "@ss_hair_studio27",
  artistHandle: "@artistby_vipin.26",
  instagramUrl: "https://www.instagram.com/ss_hair_studio27/",
  dmUrl: "https://ig.me/m/ss_hair_studio27",
  youtubeUrl: "https://www.youtube.com/shorts/FUwcvBXB4Co",
  tagline: "Transformation Looks, One Cut at a Time",
  bioLine: "Professional Hair Artist · Men's Grooming & Bridal Makeover",
  address: {
    salon: "The Dream Unisex Salon & Academy",
    street: "Rajghat Road, Vrindavan Colony",
    city: "Barwani, Madhya Pradesh",
    full: "The Dream Unisex Salon, Rajghat Road, Vrindavan Colony, Barwani, Madhya Pradesh",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Rajghat+Road+Vrindavan+Colony+Barwani+Madhya+Pradesh",
  },
  stats: [
    { value: "26+", label: "Signature Reels & Looks" },
    { value: "Certified", label: "Kamna Joshi Beauty School" },
    { value: "Unisex", label: "Men's & Bridal Atelier" },
    { value: "Barwani", label: "Rajghat Road Studio" },
  ],
};

export const STUDIO_SERVICES: StudioService[] = [
  {
    id: "mens-hair-artistry",
    title: "Men's Hair Artistry & Skin Fades",
    pillar: "mens",
    description:
      "Precision cuts tailored to your face structure, hair texture, and everyday confidence.",
    highlights: [
      "Straight-Hair Textured Cuts",
      "Clean Skin Fades & Tapers",
      "Mess-to-Art Transformations",
      "Beard Sculpt & Line-Up",
    ],
  },
  {
    id: "royal-bridal-makeovers",
    title: "Royal & Regional Bridal Makeovers",
    pillar: "bridal",
    description:
      "Traditional at heart, flawless by art — signature regional bridal looks crafted with zero rush.",
    highlights: [
      "Rajasthani Royal Bride",
      "Marathi Mulgi Traditional Look",
      "Bengali Bridal Look",
      "80s Retro Banarasi Dulhaniya",
    ],
  },
  {
    id: "occasion-makeup-looks",
    title: "Engagement, Haldi & Party Glam",
    pillar: "occasion",
    description:
      "Soft, luminous, and camera-ready finishes for every pre-wedding ceremony and evening event.",
    highlights: [
      "Engagement Soft Glow Look",
      "Haldi Ceremony Fresh Look",
      "Karwa Chauth Royal Look",
      "Glossy & Smokey-Eye Party Glam",
    ],
  },
  {
    id: "bridal-hair-draping",
    title: "Bridal Hairstyling & Saree Draping",
    pillar: "bridal",
    description:
      "Intricate floral buns, braided gajra detailing, and crisp traditional saree draping.",
    highlights: [
      "Floral Gajra & Braid Styling",
      "Nauvari Saree Draping",
      "Pure Banarasi Silk Draping",
      "Temple Jewellery Setting",
    ],
  },
  {
    id: "mens-grooming-styling",
    title: "Complete Men's Makeover",
    pillar: "mens",
    description:
      "Full grooming and hair styling sessions for weddings, shoots, and special occasions.",
    highlights: [
      "Groom & Family Styling",
      "Blow-Dry & Volume Setting",
      "Skin Prep & Fresh Finish",
      "Personal Style Consultation",
    ],
  },
  {
    id: "hd-editorial-finish",
    title: "HD & Soft-Skin Studio Finish",
    pillar: "occasion",
    description:
      "Long-wear, breathable makeup artistry designed to look natural in person and radiant on camera.",
    highlights: [
      "Fresh Skin, Soft Glow Prep",
      "Soft Brown Smokey Eyes",
      "Bold Winged Liner & Rosy Blush",
      "Deep Wine & Glossy Lip Finishes",
    ],
  },
];

export const SIGNATURE_LOOKS: SignatureLook[] = [
  {
    id: "rajasthani-royal",
    title: "Rajasthani Royal Bride",
    category: "bridal",
    subtitle: "Royal Hues, Regal Beauty",
    caption:
      "Traditional Rajasthani bridal glam paired with braided floral hairstyling and heritage jewellery.",
    tags: ["Bridal Makeup", "Floral Braid", "Royal Look"],
  },
  {
    id: "straight-hair-fade",
    title: "Straight Hair & Skin Fade",
    category: "mens",
    subtitle: "Steady Confidence",
    caption:
      "Modern straight-hair styling and crisp skin fade crafted for effortless everyday sharpness.",
    tags: ["Skin Fade", "Straight Hair", "Men's Cut"],
  },
  {
    id: "marathi-mulgi",
    title: "Marathi Mulgi Bridal",
    category: "bridal",
    subtitle: "Traditional at Heart, Flawless by Art",
    caption:
      "Authentic Nauvari saree draping, classic nath styling, and floral bun hair artistry.",
    tags: ["Nauvari Draping", "Floral Bun", "Marathi Look"],
  },
  {
    id: "80s-dulhaniya",
    title: "80's Ki Dulhaniya",
    category: "bridal",
    subtitle: "Banarasi Katan Silk & Temple Gold",
    caption:
      "Soft brown smokey eyes, bold winged liner, rosy blush, deep wine lips, alta & laal chooda.",
    tags: ["Banarasi Silk", "Smokey Eyes", "Retro Bride"],
  },
  {
    id: "glossy-party",
    title: "Glossy Soft-Glow Glam",
    category: "occasion",
    subtitle: "Fresh Skin, Soft Glow, Zero Rush",
    caption:
      "Dewy, luminous complexion with glossy lips and soft-focus eye definition for receptions & parties.",
    tags: ["Glossy Makeup", "Engagement", "Party Look"],
  },
  {
    id: "bengali-karwa",
    title: "Bengali & Festive Bridal",
    category: "hairstyling",
    subtitle: "Intricate Draping & Gajra Craft",
    caption:
      "Custom festive & regional makeovers for Karwa Chauth, Haldi, and traditional ceremonies.",
    tags: ["Bengali Bride", "Karwa Chauth", "Hairstyling"],
  },
];
