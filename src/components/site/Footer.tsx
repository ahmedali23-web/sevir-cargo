import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import type { Locale, Service, SiteSettings } from "@/lib/types";
import { dictionary, localePath, NAV_ITEMS, navLabel, ROUTES } from "@/lib/i18n";
import { t, telHref, whatsappHref } from "@/lib/utils";
import { SocialLinks } from "./SocialLinks";
import { BackToTop } from "./BackToTop";

export function Footer({
  locale,
  settings,
  services,
}: {
  locale: Locale;
  settings: SiteSettings;
  services: Service[];
}) {
  const dict = dictionary[locale];
  const year = new Date().getFullYear();
  const contact = settings.contact;
  const hasChannels = Boolean(contact.phone || contact.email || contact.whatsapp || contact.address[locale]);
  const published = services.filter((service) => service.published).slice(0, 7);

  return (
    <footer className="relative overflow-hidden bg-[#050404] text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -start-40 top-0 h-[420px] w-[420px] rounded-full bg-brand/12 blur-[120px]" />
        <div className="absolute -end-24 bottom-0 h-[360px] w-[360px] rounded-full bg-gold/8 blur-[110px]" />
        <svg
          viewBox="0 0 1200 420"
          className="absolute inset-x-0 bottom-0 h-full w-full opacity-[0.07]"
          fill="none"
          preserveAspectRatio="xMidYMax slice"
          aria-hidden="true"
        >
          <path d="M30 330C250 240 350 120 600 180s430 40 570-60" stroke="#FDCA05" strokeWidth="1.2" strokeDasharray="5 7" />
          <circle cx="30" cy="330" r="4" fill="#FDCA05" />
          <circle cx="600" cy="180" r="4" fill="#FDCA05" />
          <circle cx="1170" cy="120" r="4" fill="#FDCA05" />
          <path d="M0 390C220 330 380 380 620 350s400-90 580-130" stroke="#0D7821" strokeWidth="1" />
        </svg>
      </div>

      <div className="container-page relative py-14 sm:py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_0.9fr_1fr_1.15fr] lg:gap-8">
          <div>
            <Link
              href={localePath(locale, "/")}
              className="inline-block transition duration-300 hover:-translate-y-0.5"
              aria-label={t(settings.brand.name, locale)}
            >
              <Image
                src="/images/logo-wide.webp"
                alt={t(settings.brand.name, locale)}
                width={1400}
                height={526}
                className="h-auto w-[280px] max-w-full sm:w-[320px]"
              />
            </Link>
            <p className="mt-5 max-w-sm text-[0.9rem] leading-[1.95] text-white/55">
              {t(settings.brand.description, locale)}
            </p>
            <p className="mt-5 flex items-center gap-2 text-[0.74rem] font-semibold uppercase tracking-[0.18em] text-gold/80">
              {t(settings.brand.tagline, locale)}
            </p>
            <SocialLinks social={settings.social} className="mt-5 flex flex-wrap gap-2" label={dict.footer.follow} />
          </div>

          <div>
            <h2 className="text-[0.82rem] font-bold uppercase tracking-[0.16em] text-white">{dict.footer.linksTitle}</h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.key}>
                  <Link
                    href={localePath(locale, ROUTES[item.key])}
                    className="inline-flex items-center gap-2 text-[0.88rem] text-white/55 transition hover:text-gold"
                  >
                    {navLabel(item, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[0.82rem] font-bold uppercase tracking-[0.16em] text-white">
              {dict.footer.servicesTitle}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {published.map((service) => (
                <li key={service.id}>
                  <Link
                    href={
                      service.slug === "air-freight"
                        ? localePath(locale, "/air-freight")
                        : `${localePath(locale, "/services")}#${service.slug}`
                    }
                    className="inline-flex items-start gap-2 text-[0.88rem] leading-relaxed text-white/55 transition hover:text-gold"
                  >
                    {t(service.title, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[0.82rem] font-bold uppercase tracking-[0.16em] text-white">
              {dict.footer.contactTitle}
            </h2>
            {hasChannels ? (
              <ul className="mt-4 space-y-3 text-[0.88rem] text-white/60">
                {contact.phone && (
                  <li>
                    <a href={telHref(contact.phone)} className="flex items-center gap-2.5 transition hover:text-gold" dir="ltr">
                      <Phone className="h-4 w-4 shrink-0 text-gold/70" />
                      <span className="num">{contact.phone}</span>
                    </a>
                  </li>
                )}
                {contact.whatsapp && (
                  <li>
                    <a
                      href={whatsappHref(contact.whatsapp, dict.whatsapp.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 transition hover:text-gold"
                      dir="ltr"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0 text-gold/70" />
                      <span className="num">WhatsApp {contact.whatsapp}</span>
                    </a>
                  </li>
                )}
                {contact.email && (
                  <li>
                    <a href={`mailto:${contact.email}`} className="flex items-center gap-2.5 transition hover:text-gold" dir="ltr">
                      <Mail className="h-4 w-4 shrink-0 text-gold/70" />
                      <span className="break-all font-latin">{contact.email}</span>
                    </a>
                  </li>
                )}
                {contact.address[locale] && (
                  <li className="flex items-start gap-2.5">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold/70" />
                    <span>{contact.address[locale]}</span>
                  </li>
                )}
                {contact.hours[locale] && (
                  <li className="flex items-start gap-2.5">
                    <Clock className="mt-1 h-4 w-4 shrink-0 text-gold/70" />
                    <span>{contact.hours[locale]}</span>
                  </li>
                )}
              </ul>
            ) : (
              <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-[0.86rem] leading-relaxed text-white/55">{dict.footer.contactEmpty}</p>
                <Link
                  href={localePath(locale, "/contact")}
                  className="mt-3 inline-flex items-center gap-1.5 text-[0.84rem] font-bold text-gold transition hover:text-[#e8d29a]"
                >
                  {dict.footer.contactCta}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/8">
        <div className="container-page flex flex-col gap-3 py-5 text-[0.76rem] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {t(settings.brand.legalName, locale)} — {dict.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href={localePath(locale, "/credits")} className="transition hover:text-white/70">
              {dict.footer.credits}
            </Link>
            <BackToTop label={locale === "ar" ? "العودة إلى الأعلى" : locale === "fr" ? "Retour en haut" : "Back to top"} />
          </div>
        </div>
      </div>
    </footer>
  );
}
