import type { Metadata } from "next";
import { getDb } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";
import { GalleryView } from "@/components/views/GalleryView";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const db = await getDb();
  return buildPageMetadata({
    locale: "fr",
    path: "/gallery",
    seo: db.pages.gallery.seo,
    image: db.pages.gallery.hero.image,
  });
}

export default async function FrenchGalleryPage() {
  const db = await getDb();
  return <GalleryView locale="fr" db={db} />;
}
