export type Locale = "ar" | "en" | "fr";

export type Localized = { ar: string; en: string; fr?: string };

export type LocalizedList = { ar: string[]; en: string[]; fr?: string[] };

export type IconName =
  | "ship"
  | "anchor"
  | "building"
  | "clipboard"
  | "factory"
  | "headset"
  | "messages"
  | "globe"
  | "route"
  | "package"
  | "boxes"
  | "container"
  | "warehouse"
  | "truck"
  | "shield"
  | "clock"
  | "users"
  | "handshake"
  | "target"
  | "compass"
  | "fileCheck"
  | "badge"
  | "plane";

export interface Feature {
  id: string;
  icon: IconName;
  title: Localized;
  text: Localized;
}

export interface JourneyStep {
  id: string;
  icon: IconName;
  title: Localized;
  text: Localized;
}

export interface Stat {
  id: string;
  value: string;
  suffix: Localized;
  label: Localized;
}

export interface Service {
  id: string;
  slug: string;
  icon: IconName;
  image: string;
  title: Localized;
  short: Localized;
  description: Localized;
  features: LocalizedList;
  order: number;
  published: boolean;
}

export type GalleryCategory = "office" | "ports" | "packing" | "arrival";

export interface GalleryItem {
  id: string;
  type: "image" | "video";
  src: string;
  poster?: string;
  title: Localized;
  caption?: Localized;
  category: GalleryCategory;
  order: number;
  published: boolean;
}

export interface FaqItem {
  id: string;
  question: Localized;
  answer: Localized;
  order: number;
  published: boolean;
}

export interface SeoFields {
  title: Localized;
  description: Localized;
}

export interface SectionHeading {
  eyebrow: Localized;
  title: Localized;
  text: Localized;
}

export interface CtaBlock {
  title: Localized;
  text: Localized;
  primary: Localized;
  secondary: Localized;
  image: string;
}

export interface SiteSettings {
  brand: {
    name: Localized;
    legalName: Localized;
    tagline: Localized;
    description: Localized;
    logo: string;
  };
  contact: {
    phone: string;
    phoneAlt: string;
    whatsapp: string;
    email: string;
    address: Localized;
    hours: Localized;
    mapUrl: string;
    mapEmbedUrl: string;
  };
  social: {
    facebook: string;
    instagram: string;
    tiktok: string;
    snapchat: string;
    linkedin: string;
    youtube: string;
    x: string;
  };
  seo: {
    siteUrl: string;
    defaultTitle: Localized;
    defaultDescription: Localized;
    keywords: Localized;
    ogImage: string;
  };
  theme: {
    navy: string;
    brand: string;
    gold: string;
  };
  announcement: {
    enabled: boolean;
    text: Localized;
    link: string;
  };
}

export interface HomeContent {
  hero: {
    eyebrow: Localized;
    title: Localized;
    highlight: Localized;
    text: Localized;
    primaryCta: Localized;
    secondaryCta: Localized;
    image: string;
    cardTitle: Localized;
    cardText: Localized;
    routeFrom: Localized;
    routeTo: Localized;
    routeNote: Localized;
  };
  stats: Stat[];
  servicesSection: SectionHeading & { cta: Localized };
  featuresSection: SectionHeading;
  features: Feature[];
  journey: SectionHeading & { cta: Localized; steps: JourneyStep[] };
  duration: {
    eyebrow: Localized;
    title: Localized;
    text: Localized;
    value: string;
    unit: Localized;
    note: Localized;
    image: string;
  };
  video: SectionHeading & {
    poster: string;
    videoUrl: string;
    caption: Localized;
  };
  gallerySection: SectionHeading & { cta: Localized };
  why: SectionHeading & { image: string; items: Feature[] };
  faqSection: SectionHeading & { note: Localized; cta: Localized };
  contactSection: SectionHeading;
  cta: CtaBlock;
  seo: SeoFields;
}

export interface AboutContent {
  hero: { eyebrow: Localized; title: Localized; text: Localized; image: string };
  story: SectionHeading & { image: string; paragraphs: LocalizedList };
  mission: SectionHeading & { image: string };
  values: Feature[];
  commitments: SectionHeading & { items: LocalizedList };
  cta: CtaBlock;
  seo: SeoFields;
}

export interface OfficeContent {
  hero: { eyebrow: Localized; title: Localized; text: Localized; image: string };
  intro: SectionHeading & { image: string; paragraphs: LocalizedList };
  services: Feature[];
  galleryHeading: SectionHeading;
  visit: { eyebrow: Localized; title: Localized; text: Localized; note: Localized };
  cta: CtaBlock;
  seo: SeoFields;
}

export interface AirContent {
  hero: { eyebrow: Localized; title: Localized; text: Localized; image: string };
  intro: SectionHeading;
  features: Feature[];
  goods: { eyebrow: Localized; title: Localized; text: Localized; items: LocalizedList };
  stages: { eyebrow: Localized; title: Localized; text: Localized; steps: JourneyStep[] };
  speed: { eyebrow: Localized; title: Localized; text: Localized; points: LocalizedList };
  transit: {
    eyebrow: Localized;
    title: Localized;
    text: Localized;
    seaLabel: Localized;
    seaValue: string;
    seaUnit: Localized;
    airLabel: Localized;
    airValue: Localized;
    note: Localized;
  };
  faqs: { eyebrow: Localized; title: Localized; items: { question: Localized; answer: Localized }[] };
  cta: CtaBlock;
  seo: SeoFields;
}

export interface PagesContent {
  services: {
    hero: { eyebrow: Localized; title: Localized; text: Localized; image: string };
    intro: SectionHeading;
    seo: SeoFields;
  };
  journey: {
    hero: { eyebrow: Localized; title: Localized; text: Localized; image: string };
    intro: SectionHeading;
    note: Localized;
    cta: CtaBlock;
    seo: SeoFields;
  };
  contact: {
    hero: { eyebrow: Localized; title: Localized; text: Localized; image: string };
    intro: SectionHeading;
    channelsTitle: Localized;
    channelsText: Localized;
    seo: SeoFields;
  };
  gallery: {
    hero: { eyebrow: Localized; title: Localized; text: Localized; image: string };
    intro: SectionHeading;
    seo: SeoFields;
  };
  air: AirContent;
}

export interface Database {
  version: number;
  settings: SiteSettings;
  home: HomeContent;
  about: AboutContent;
  office: OfficeContent;
  pages: PagesContent;
  services: Service[];
  faqs: FaqItem[];
  gallery: GalleryItem[];
}

export const emptyLocalized = (): Localized => ({ ar: "", en: "", fr: "" });
