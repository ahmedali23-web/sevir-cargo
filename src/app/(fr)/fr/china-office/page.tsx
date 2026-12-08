import type { Metadata } from "next";
import { getDb } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";
import { OfficeView } from "@/components/views/OfficeView";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const db = await getDb();
  return buildPageMetadata({
    locale: "fr",
    path: "/china-office",
    seo: db.office.seo,
    image: db.office.hero.image,
  });
}

export default async function FrenchOfficePage() {
  const db = await getDb();
  return <OfficeView locale="fr" db={db} />;
}
