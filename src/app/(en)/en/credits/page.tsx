import type { Metadata } from "next";
import { getDb } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";
import { CreditsView } from "@/components/views/CreditsView";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const db = await getDb();
  return buildPageMetadata({
    locale: "en",
    path: "/credits",
    seo: {
      title: { ar: "حقوق الصور والفيديو | مؤسسة السفير للخدمات", en: "Image & Video Credits | SEVIR CARGO" },
      description: {
        ar: "مصادر وتراخيص الصور والفيديو المستخدمة في موقع مؤسسة السفير للخدمات.",
        en: "Sources and licences for the images and video used on the SEVIR CARGO website.",
      },
    },
    image: db.settings.seo.ogImage,
  });
}

export default async function EnglishCreditsPage() {
  return <CreditsView locale="en" />;
}
