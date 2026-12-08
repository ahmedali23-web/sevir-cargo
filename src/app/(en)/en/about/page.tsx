import type { Metadata } from "next";
import { getDb } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";
import { AboutView } from "@/components/views/AboutView";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const db = await getDb();
  return buildPageMetadata({
    locale: "en",
    path: "/about",
    seo: db.about.seo,
    image: db.about.hero.image,
  });
}

export default async function EnglishAboutPage() {
  const db = await getDb();
  return <AboutView locale="en" db={db} />;
}
