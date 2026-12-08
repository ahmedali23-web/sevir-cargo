import type { MetadataRoute } from "next";
import { getDb } from "@/lib/db";
import { getSiteUrl } from "@/lib/utils";

export const revalidate = 3600;

export default async function robots(): Promise<MetadataRoute.Robots> {
  const db = await getDb();
  const base = getSiteUrl(db.settings);

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
