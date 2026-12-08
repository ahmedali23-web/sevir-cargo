import type { Metadata, Viewport } from "next";
import "@fontsource-variable/cairo";
import "@fontsource-variable/outfit";
import "../globals.css";
import { getDb } from "@/lib/db";
import { buildBaseMetadata } from "@/lib/seo";
import { SiteShell } from "@/components/site/SiteShell";

export async function generateMetadata(): Promise<Metadata> {
  return buildBaseMetadata("fr");
}

export const viewport: Viewport = {
  themeColor: "#050404",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default async function FrenchLayout({ children }: { children: React.ReactNode }) {
  const db = await getDb();
  return (
    <html lang="fr" dir="ltr">
      <body>
        <SiteShell locale="fr" db={db}>
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
