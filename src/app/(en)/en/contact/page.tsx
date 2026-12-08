import type { Metadata } from "next";
import { getDb } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";
import { ContactView } from "@/components/views/ContactView";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const db = await getDb();
  return buildPageMetadata({
    locale: "en",
    path: "/contact",
    seo: db.pages.contact.seo,
    image: db.pages.contact.hero.image,
  });
}

export default async function EnglishContactPage() {
  const db = await getDb();
  return <ContactView locale="en" db={db} />;
}
