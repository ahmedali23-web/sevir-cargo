import type { Metadata } from "next";
import { getDb } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";
import { ServicesView } from "@/components/views/ServicesView";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const db = await getDb();
  return buildPageMetadata({
    locale: "fr",
    path: "/services",
    seo: db.pages.services.seo,
    image: db.pages.services.hero.image,
  });
}

export default async function FrenchServicesPage() {
  const db = await getDb();
  return <ServicesView locale="fr" db={db} />;
}
