export type LogoSurface = "light" | "dark-warm" | "dark-pure" | "badge";

export type PartnerCategory =
  | "All"
  | "Fashion & Kids"
  | "Jewellery"
  | "Wellness & Care"
  | "Real Estate";

export interface ClientLogoItem {
  id: string;
  name: string;
  logo: string;
  surface: LogoSurface;
  category: Exclude<PartnerCategory, "All">;
  tagline: string;
  metric?: string;
  caseStudySlug?: string;
  paddingClass?: string;
}

export const PARTNER_CATEGORIES: PartnerCategory[] = [
  "All",
  "Fashion & Kids",
  "Jewellery",
  "Wellness & Care",
  "Real Estate",
];

export const CLIENT_LOGOS: ClientLogoItem[] = [
  {
    id: "talbeena-wears",
    name: "Talbeena Wears",
    logo: "/client-logos/01_Tebeena_Wears.png",
    surface: "light",
    category: "Fashion & Kids",
    tagline: "Kids Clothing & E-commerce",
    metric: "PKR 3 Crore+ Sales",
    caseStudySlug: "talbeena-wears",
    paddingClass: "p-3.5 sm:p-4",
  },
  {
    id: "atomic-muscles",
    name: "Atomic Muscles",
    logo: "/client-logos/03_Atomic_Muscles.png",
    surface: "dark-warm",
    category: "Wellness & Care",
    tagline: "Fitness & Sports Nutrition",
    metric: "4.1x ROAS",
    caseStudySlug: "atomic-muscles",
    paddingClass: "p-3 sm:p-3.5",
  },
  {
    id: "ashraf-naturals",
    name: "Ashraf Naturals",
    logo: "/client-logos/06_Ashraf_Naturals.png",
    surface: "light",
    category: "Wellness & Care",
    tagline: "Health & Organic Wellness",
    metric: "PKR 1 Crore / Mo",
    caseStudySlug: "ashraf-naturals",
    paddingClass: "p-2.5 sm:p-3",
  },
  {
    id: "zamal-jewels",
    name: "Zamal Jewels",
    logo: "/client-logos/05_Zamal_Jewels.png",
    surface: "dark-warm",
    category: "Jewellery",
    tagline: "Luxury Jewellery Brand",
    metric: "+280% Growth",
    caseStudySlug: "zamal-jewels",
    paddingClass: "p-2.5 sm:p-3",
  },
  {
    id: "jadenos-jewellery",
    name: "Jadenos Jewellery",
    logo: "/client-logos/04_Jadenos_Jewellery.png",
    surface: "light",
    category: "Jewellery",
    tagline: "Fine Jewellery E-commerce",
    metric: "Profitable Scale",
    caseStudySlug: "jadenos-jewellery",
    paddingClass: "px-5 py-4",
  },
  {
    id: "bay-bacha",
    name: "Bay Bacha",
    logo: "/client-logos/02_Bay_Bacha.png",
    surface: "dark-warm",
    category: "Fashion & Kids",
    tagline: "Kids Apparel & Retail",
    metric: "Fast D2C Scale",
    caseStudySlug: "bay-bacha",
    paddingClass: "p-4",
  },
  {
    id: "herbicure-naturals",
    name: "HerbiCure Naturals",
    logo: "/client-logos/07_HerbiCure_Naturals.png",
    surface: "light",
    category: "Wellness & Care",
    tagline: "Haircare & Herbal Remedies",
    metric: "3x Reach",
    caseStudySlug: "herbicure-naturals",
    paddingClass: "px-5 py-4",
  },
  {
    id: "jewellionair",
    name: "Jewellionair",
    logo: "/client-logos/09_Jewellionair.png",
    surface: "dark-pure",
    category: "Jewellery",
    tagline: "Signature Luxury Jewellery",
    paddingClass: "p-2.5 sm:p-3",
  },
  {
    id: "call-to-care",
    name: "Call to Care",
    logo: "/client-logos/08_Call_to_Care.png",
    surface: "badge",
    category: "Wellness & Care",
    tagline: "Healthcare & Patient Care",
  },
  {
    id: "hh-investments",
    name: "H&H Investments",
    logo: "/client-logos/10_HH_Investments.png",
    surface: "light",
    category: "Real Estate",
    tagline: "Real Estate & Investments",
    paddingClass: "px-5 py-4",
  },
  {
    id: "city-associates",
    name: "CITI Associates",
    logo: "/client-logos/11_City_Associates.png",
    surface: "light",
    category: "Real Estate",
    tagline: "Real Estate Advisory",
    paddingClass: "p-3 sm:p-4",
  },
];

export function getLogoSurfaceClasses(surface: LogoSurface): string {
  switch (surface) {
    case "dark-warm":
      return "bg-[#141210] border-zinc-800/80";
    case "dark-pure":
      return "bg-[#000000] border-zinc-800/80";
    case "badge":
      return "bg-white border-zinc-200/80";
    case "light":
    default:
      return "bg-white border-zinc-200/80";
  }
}
