import type { Metadata, Viewport } from "next";
import "@fontsource-variable/cairo";
import "@fontsource-variable/outfit";
import "../globals.css";
import { getDb } from "@/lib/db";
import { buildBaseMetadata } from "@/lib/seo";
import { SiteShell } from "@/components/site/SiteShell";

export async function generateMetadata(): Promise<Metadata> {
  return buildBaseMetadata("en");
}

export const viewport: Viewport = {
  themeColor: "#050404",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default async function EnglishLayout({ children }: { children: React.ReactNode }) {
  const db = await getDb();
  return (
    <html lang="en" dir="ltr">
      <body>
        <SiteShell locale="en" db={db}>
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
