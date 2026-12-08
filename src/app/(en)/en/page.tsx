import type { Metadata } from "next";
import { getDb } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";
import { HomeView } from "@/components/views/HomeView";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const db = await getDb();
  return buildPageMetadata({ locale: "en", path: "/", seo: db.home.seo, image: db.home.hero.image });
}

export default async function EnglishHomePage() {
  const db = await getDb();
  return <HomeView locale="en" db={db} />;
}
