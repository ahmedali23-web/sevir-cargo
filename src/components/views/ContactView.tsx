import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin, MessageCircle } from "lucide-react";
import type { Database, Locale } from "@/lib/types";
import { dictionary, localePath } from "@/lib/i18n";
import { t, whatsappHref } from "@/lib/utils";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ContactChannels } from "@/components/site/ContactChannels";
import { FaqAccordion } from "@/components/site/FaqAccordion";

export function ContactView({
  locale,
  db,
}: {
  locale: Locale;
  db: Database;
}) {
  const page = db.pages.contact;
  const dict = dictionary[locale];
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  const contact = db.settings.contact;
  const faqs = db.faqs.filter((item) => item.published).sort((a, b) => a.order - b.order).slice(0, 5);

  return (
    <>
      <PageHero
        locale={locale}
        image={page.hero.image}
        eyebrow={t(page.hero.eyebrow, locale)}
        title={t(page.hero.title, locale)}
        text={t(page.hero.text, locale)}
        breadcrumb={dict.nav.contact}
        compact
      >
        {contact.whatsapp && (
          <a
            href={whatsappHref(contact.whatsapp, dict.whatsapp.message)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold"
          >
            <MessageCircle className="h-4 w-4" />
            {dict.contact.whatsappCta}
          </a>
        )}
      </PageHero>

      <section className="section bg-paper">
        <div className="container-page">
          <SectionHeading
            eyebrow={t(page.intro.eyebrow, locale)}
            title={t(page.intro.title, locale)}
            text={t(page.intro.text, locale)}
            align="center"
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
            <div className="rounded-[1.5rem] border border-navy/8 bg-white p-5 shadow-[0_30px_70px_-50px_rgba(5,4,4,0.5)] sm:p-8">
              <h2 className="text-[1.2rem] font-extrabold text-navy">{t(page.channelsTitle, locale)}</h2>
              <p className="mt-1.5 text-[0.86rem] leading-relaxed text-muted">{t(page.channelsText, locale)}</p>
              <div className="mt-6">
                <ContactChannels locale={locale} settings={db.settings} />
              </div>
            </div>

            <div className="space-y-5">
              <div className="rounded-[1.5rem] border border-navy/8 bg-white p-5 sm:p-6">
                <h2 className="text-[1.05rem] font-extrabold text-navy">{t(page.channelsTitle, locale)}</h2>
                <p className="mt-1.5 text-[0.82rem] leading-relaxed text-muted">{t(page.channelsText, locale)}</p>
                <div className="mt-4">
                  <ContactChannels locale={locale} settings={db.settings} />
                </div>
              </div>

              <div className="relative overflow-hidden rounded-[1.5rem] border border-navy/8 bg-[#050404] text-white">
                {contact.mapEmbedUrl ? (
                  <iframe
                    src={contact.mapEmbedUrl}
                    title={dict.contact.map}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-[280px] w-full border-0"
                    allowFullScreen
                  />
                ) : (
                  <div className="relative flex h-[240px] flex-col items-center justify-center p-6 text-center">
                    <Image
                      src="/images/west-africa-port.webp"
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 100vw, 35vw"
                      className="object-cover opacity-25"
                    />
                    <div className="pattern-grid absolute inset-0 opacity-30" aria-hidden="true" />
                    <div className="relative">
                      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-gold/15 text-gold">
                        <MapPin className="h-5 w-5" />
                      </span>
                      <p className="mt-3 text-[0.9rem] font-bold">{dict.contact.map}</p>
                      <p className="mt-1 max-w-[240px] text-[0.76rem] leading-relaxed text-white/50">
                        {locale === "ar"
                          ? "يُضاف الموقع الرسمي عند توفره."
                          : locale === "fr"
                            ? "L’emplacement officiel sera indiqué dès qu’il sera disponible."
                            : "The official location will be added once available."}
                      </p>
                      {contact.mapUrl && (
                        <a
                          href={contact.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-1.5 text-[0.78rem] font-bold text-gold"
                        >
                          {dict.contact.openMap}
                          <Arrow className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-gold/25 bg-gold/[0.06] p-4">
                <p className="text-[0.8rem] leading-relaxed text-ink-soft">{dict.contact.formNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <section className="section bg-white">
          <div className="container-page grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-12">
            <div>
              <span className="eyebrow">{locale === "ar" ? "الأسئلة الشائعة" : locale === "fr" ? "FAQ" : "FAQ"}</span>
              <h2 className="mt-4 text-[1.7rem] font-extrabold leading-[1.3] text-navy sm:text-[2rem]">
                {locale === "ar" ? "قبل أن تراسلنا" : locale === "fr" ? "Avant de nous contacter" : "Before you get in touch"}
              </h2>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-ink-soft">{dict.faq.more}</p>
              <Link href={localePath(locale, "/journey")} className="mt-5 inline-flex items-center gap-2 text-[0.82rem] font-bold text-brand">
                {dict.nav.journey}
                <Arrow className="h-3.5 w-3.5" />
              </Link>
            </div>
            <FaqAccordion items={faqs} locale={locale} />
          </div>
        </section>
      )}
    </>
  );
}
