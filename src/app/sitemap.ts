import type { MetadataRoute } from "next";
import { getDb } from "@/lib/db";
import { getSiteUrl } from "@/lib/utils";
import { ROUTES } from "@/lib/i18n";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const db = await getDb();
  const base = getSiteUrl(db.settings);
  const now = new Date();
  const paths = Object.values(ROUTES);

  const entries: MetadataRoute.Sitemap = [];

  for (const path of paths) {
    const arUrl = `${base}${path === "/" ? "" : path}`;
    const enUrl = `${base}${path === "/" ? "/en" : `/en${path}`}`;
    const frUrl = `${base}${path === "/" ? "/fr" : `/fr${path}`}`;
    const priority = path === "/" ? 1 : path === "/contact" ? 0.9 : 0.8;
    const languages = { ar: arUrl, en: enUrl, fr: frUrl };

    entries.push({
      url: arUrl,
      lastModified: now,
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority,
      alternates: { languages },
    });
    entries.push({
      url: enUrl,
      lastModified: now,
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: Math.max(0.5, priority - 0.1),
      alternates: { languages },
    });
    entries.push({
      url: frUrl,
      lastModified: now,
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: Math.max(0.5, priority - 0.1),
      alternates: { languages },
    });
  }

  return entries;
}
