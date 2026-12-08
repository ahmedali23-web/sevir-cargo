import type { Metadata } from "next";
import { getDb } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";
import { JourneyView } from "@/components/views/JourneyView";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const db = await getDb();
  return buildPageMetadata({
    locale: "fr",
    path: "/journey",
    seo: db.pages.journey.seo,
    image: db.pages.journey.hero.image,
  });
}

export default async function FrenchJourneyPage() {
  const db = await getDb();
  return <JourneyView locale="fr" db={db} />;
}
