import type { Metadata, Viewport } from "next";
import "@fontsource-variable/cairo";
import "@fontsource-variable/outfit";
import "../globals.css";
import { getDb } from "@/lib/db";
import { buildBaseMetadata } from "@/lib/seo";
import { SiteShell } from "@/components/site/SiteShell";

export async function generateMetadata(): Promise<Metadata> {
  return buildBaseMetadata("ar");
}

export const viewport: Viewport = {
  themeColor: "#050404",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default async function ArabicLayout({ children }: { children: React.ReactNode }) {
  const db = await getDb();
  return (
    <html lang="ar" dir="rtl">
      <body>
        <SiteShell locale="ar" db={db}>
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
