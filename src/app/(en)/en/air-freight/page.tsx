import type { Metadata } from "next";
import { getDb } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";
import { AirFreightView } from "@/components/views/AirFreightView";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const db = await getDb();
  return buildPageMetadata({
    locale: "en",
    path: "/air-freight",
    seo: db.pages.air.seo,
    image: db.pages.air.hero.image,
  });
}

export default async function EnglishAirFreightPage() {
  const db = await getDb();
  return <AirFreightView locale="en" db={db} />;
}
