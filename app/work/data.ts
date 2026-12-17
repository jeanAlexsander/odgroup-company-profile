import type { Shape } from "./shapes";

export type Project = {
  slug: string;
  title: string;
  shape: Shape;
  video: boolean;
  categories: string[];
  dark?: boolean;
};

export const categories = [
  { slug: "featured", label: "Featured" },
  { slug: "professional-services", label: "Professional Services" },
  { slug: "not-for-profit", label: "Not for Profit" },
  { slug: "innovation", label: "Innovation" },
  { slug: "property-home", label: "Home & Property" },
  { slug: "education", label: "Education" },
  { slug: "health-wellbeing", label: "Health & Wellbeing" },
  { slug: "industry", label: "Industry" },
  { slug: "community-purpose", label: "Community & Purpose" },
  { slug: "ui-ux", label: "UI & UX" },
];

export const projects: Project[] = [
  {
    slug: "exposing-surveillance",
    title: "Exposing Surveillance",
    shape: "landscape",
    video: true,
    categories: ["innovation", "community-purpose"],
  },
  {
    slug: "national-breast-cancer-foundation",
    title: "National Breast Cancer Foundation",
    shape: "portrait",
    video: false,
    categories: ["not-for-profit", "health-wellbeing"],
  },
  {
    slug: "talk-n-walk",
    title: "Talk N Walk",
    shape: "portrait",
    video: true,
    categories: ["health-wellbeing", "community-purpose"],
  },
  {
    slug: "trails-wa-mobile-app",
    title: "Trails WA Mobile App",
    shape: "landscape",
    video: false,
    categories: ["community-purpose"],
  },
  {
    slug: "sussex-taps",
    title: "Sussex Taps",
    shape: "portrait",
    video: true,
    categories: ["property-home"],
  },
  {
    slug: "chaleit",
    title: "Chaleit",
    shape: "portrait",
    video: false,
    categories: ["professional-services"],
  },
  {
    slug: "marvell-tile-stone",
    title: "Marvell Tile & Stone",
    shape: "landscape",
    video: true,
    categories: ["property-home"],
  },
  {
    slug: "cancer-council-wa",
    title: "Cancer Council WA",
    shape: "portrait",
    video: true,
    categories: ["not-for-profit", "health-wellbeing"],
  },
  {
    slug: "loam",
    title: "Loam",
    shape: "portrait",
    video: false,
    categories: ["innovation"],
  },
  {
    slug: "scotch-college-melbourne",
    title: "Scotch College Melbourne",
    shape: "landscape",
    video: true,
    categories: ["education"],
  },
  {
    slug: "ahwaa",
    title: "AHWAA",
    shape: "portrait",
    video: false,
    categories: ["innovation", "community-purpose"],
  },
  {
    slug: "peoplekind",
    title: "PeopleKind",
    shape: "portrait",
    video: false,
    categories: ["not-for-profit"],
  },
  {
    slug: "pique",
    title: "PIQUE",
    shape: "landscape",
    video: true,
    categories: ["property-home"],
  },
  {
    slug: "fair-go-finance",
    title: "Fair Go Finance",
    shape: "portrait",
    video: false,
    categories: ["professional-services"],
    dark: true,
  },
  {
    slug: "ferox",
    title: "Ferox",
    shape: "portrait",
    video: true,
    categories: ["innovation"],
  },
  {
    slug: "fluidity",
    title: "Fluidity",
    shape: "landscape",
    video: true,
    categories: ["ui-ux"],
  },
];
