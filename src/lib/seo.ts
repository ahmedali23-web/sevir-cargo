import type { Metadata } from "next";
import { getDb } from "./db";
import { getSiteUrl, t } from "./utils";
import type { Locale, SeoFields } from "./types";

export const canonicalPath = (locale: Locale, path: string) => {
  const clean = path === "/" ? "" : path;
  if (locale === "ar") return path || "/";
  return `${locale === "fr" ? "/fr" : "/en"}${clean}`;
};

const ogLocaleFor = (locale: Locale) =>
  locale === "ar" ? "ar_MA" : locale === "fr" ? "fr_FR" : "en_US";

export async function buildPageMetadata({
  locale,
  path,
  seo,
  image,
}: {
  locale: Locale;
  path: string;
  seo?: SeoFields;
  image?: string;
}): Promise<Metadata> {
  const db = await getDb();
  const settings = db.settings;
  const siteUrl = getSiteUrl(settings);
  const title = seo ? t(seo.title, locale) : t(settings.seo.defaultTitle, locale);
  const description = seo ? t(seo.description, locale) : t(settings.seo.defaultDescription, locale);
  const canonical = canonicalPath(locale, path);
  const arPath = path;
  const enPath = path === "/" ? "/en" : `/en${path}`;
  const frPath = path === "/" ? "/fr" : `/fr${path}`;
  const ogImage = image || settings.seo.ogImage;
  const keywords = t(settings.seo.keywords, locale)
    .split(/[,،]/)
    .map((keyword) => keyword.trim())
    .filter(Boolean);

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    keywords,
    alternates: {
      canonical,
      languages: {
        ar: arPath,
        en: enPath,
        fr: frPath,
        "x-default": arPath,
      },
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: t(settings.brand.name, locale),
      title,
      description,
      locale: ogLocaleFor(locale),
      alternateLocale: locale === "ar" ? "en_US" : locale === "en" ? "ar_MA" : "en_US",
      images: ogImage ? [{ url: ogImage, width: 1600, height: 900, alt: title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

export async function buildBaseMetadata(locale: Locale): Promise<Metadata> {
  const db = await getDb();
  const settings = db.settings;
  const siteUrl = getSiteUrl(settings);
  const title = t(settings.seo.defaultTitle, locale);
  const description = t(settings.seo.defaultDescription, locale);

  return {
    metadataBase: new URL(siteUrl),
    applicationName: t(settings.brand.name, locale),
    title,
    description,
    keywords: t(settings.seo.keywords, locale)
      .split(/[,،]/)
      .map((keyword) => keyword.trim())
      .filter(Boolean),
    authors: [{ name: t(settings.brand.legalName, locale) }],
    creator: t(settings.brand.legalName, locale),
    publisher: t(settings.brand.legalName, locale),
    formatDetection: { telephone: true, address: false, email: true },
    openGraph: {
      type: "website",
      url: siteUrl,
      siteName: t(settings.brand.name, locale),
      title,
      description,
      locale: ogLocaleFor(locale),
      images: settings.seo.ogImage ? [{ url: settings.seo.ogImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: settings.seo.ogImage ? [settings.seo.ogImage] : undefined,
    },
    robots: { index: true, follow: true },
    icons: {
      icon: [{ url: "/favicon.ico" }],
      apple: [{ url: "/favicon.ico" }],
    },
  };
}
