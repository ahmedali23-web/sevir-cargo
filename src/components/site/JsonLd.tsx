import type { SiteSettings } from "@/lib/types";
import { t } from "@/lib/utils";
import type { Locale } from "@/lib/types";

export function OrganizationJsonLd({ locale, settings }: { locale: Locale; settings: SiteSettings }) {
  const siteUrl = settings.seo.siteUrl || process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const sameAs = Object.values(settings.social).filter(Boolean);
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: t(settings.brand.name, locale),
    legalName: t(settings.brand.legalName, locale),
    url: siteUrl,
    description: t(settings.brand.description, locale),
    slogan: t(settings.brand.tagline, locale),
    areaServed: [
      { "@type": "Country", name: locale === "ar" ? "موريتانيا" : locale === "fr" ? "Mauritanie" : "Mauritania" },
      { "@type": "Country", name: locale === "ar" ? "الصين" : locale === "fr" ? "Chine" : "China" },
    ],
    knowsLanguage: ["ar", "en", "fr"],
    ...(settings.brand.logo ? { logo: `${siteUrl}${settings.brand.logo}` } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };

  if (settings.contact.phone || settings.contact.email) {
    data.contactPoint = {
      "@type": "ContactPoint",
      contactType: "customer service",
      ...(settings.contact.phone ? { telephone: settings.contact.phone } : {}),
      ...(settings.contact.email ? { email: settings.contact.email } : {}),
      availableLanguage: ["ar", "en"],
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
