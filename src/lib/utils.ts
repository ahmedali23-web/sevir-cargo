import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Localized, LocalizedList, Locale, SiteSettings } from "./types";

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const t = (value: Localized | undefined, locale: Locale): string =>
  value ? value[locale] || value.en || value.ar || "" : "";

export const tl = (value: LocalizedList | undefined, locale: Locale): string[] => {
  if (!value) return [];
  const list = value[locale] ?? value.en ?? value.ar;
  return Array.isArray(list) ? list.filter(Boolean) : [];
};

export const formatDate = (iso: string, locale: Locale) => {
  try {
    return new Intl.DateTimeFormat(locale === "ar" ? "ar-MA" : locale === "fr" ? "fr-FR" : "en-GB", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
};

export const digits = (value: string, locale: Locale) =>
  locale !== "ar" ? value : value.replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);

export const getSiteUrl = (settings: SiteSettings): string => {
  const configured =
    settings.seo.siteUrl?.trim() ||
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "");
  const raw = configured || "http://localhost:3000";
  return raw.replace(/\/$/, "");
};

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export const whatsappHref = (phone: string, message?: string) => {
  const number = phone.replace(/[^\d]/g, "");
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};

export const isExternal = (href: string) => /^https?:\/\//i.test(href);

export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
