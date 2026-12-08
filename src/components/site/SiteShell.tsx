import type { ReactNode } from "react";
import type { Database, Locale } from "@/lib/types";
import { t } from "@/lib/utils";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { RevealObserver } from "./RevealObserver";
import { FloatingWhatsApp } from "./FloatingActions";
import { OrganizationJsonLd } from "./JsonLd";

export function SiteShell({
  locale,
  db,
  children,
}: {
  locale: Locale;
  db: Database;
  children: ReactNode;
}) {
  const settings = db.settings;
  const services = db.services
    .filter((service) => service.published)
    .sort((a, b) => a.order - b.order);

  return (
    <>
      <OrganizationJsonLd locale={locale} settings={settings} />
      <Header
        locale={locale}
        brandName={t(settings.brand.name, locale)}
        tagline={t(settings.brand.tagline, locale)}
        logoUrl={settings.brand.logo}
        phone={settings.contact.phone}
        email={settings.contact.email}
        whatsapp={settings.contact.whatsapp}
        announcement={settings.announcement}
      />
      <main id="main" className="min-h-[50vh]">
        {children}
      </main>
      <Footer locale={locale} settings={settings} services={services} />
      {settings.contact.whatsapp && (
        <FloatingWhatsApp
          phone={settings.contact.whatsapp}
          label={locale === "ar" ? "واتساب" : "WhatsApp"}
          message={
            locale === "ar"
              ? "مرحباً، أرغب في الاستفسار عن خدمات الشحن لدى مؤسسة السفير للخدمات."
              : locale === "fr"
                ? "Bonjour, je souhaite des informations sur les services de fret maritime de SEVIR CARGO."
                : "Hello, I would like to ask about SEVIR CARGO's shipping services."
          }
        />
      )}
      <RevealObserver />
    </>
  );
}
