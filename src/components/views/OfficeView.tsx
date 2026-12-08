import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import type { Database, Locale } from "@/lib/types";
import { dictionary, localePath } from "@/lib/i18n";
import { t, tl } from "@/lib/utils";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CtaSection } from "@/components/site/CtaSection";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { ContactChannels } from "@/components/site/ContactChannels";
import { Icon } from "@/components/Icon";

export function OfficeView({ locale, db }: { locale: Locale; db: Database }) {
  const office = db.office;
  const dict = dictionary[locale];
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  const paragraphs = tl(office.intro.paragraphs, locale);
  const gallery = db.gallery
    .filter((item) => item.published && (item.category === "office" || item.category === "ports"))
    .sort((a, b) => a.order - b.order)
    .slice(0, 6);
  const address = db.settings.contact.address[locale];

  return (
    <>
      <PageHero
        locale={locale}
        image={office.hero.image}
        eyebrow={t(office.hero.eyebrow, locale)}
        title={t(office.hero.title, locale)}
        text={t(office.hero.text, locale)}
        breadcrumb={dict.nav.office}
      >
        <Link href={localePath(locale, "/contact")} className="btn btn-gold">
          {office.visit.title ? dict.office.visit : dict.common.inquire}
          <Arrow className="h-4 w-4" />
        </Link>
      </PageHero>

      <section className="section bg-white">
        <div className="container-page grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <SectionHeading
              eyebrow={t(office.intro.eyebrow, locale)}
              title={t(office.intro.title, locale)}
              text={t(office.intro.text, locale)}
            />
            <div className="prose-site mt-6 space-y-4">
              {paragraphs.map((paragraph, index) => (
                <p key={index} data-reveal style={{ ["--reveal-delay" as string]: `${index * 70}ms` }}>
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={localePath(locale, "/contact")} className="btn btn-primary">
                {dict.office.visit}
                <Arrow className="h-4 w-4" />
              </Link>
              <Link href={localePath(locale, "/journey")} className="btn btn-outline">
                {dict.nav.journey}
              </Link>
            </div>
          </div>

          <div className="relative" data-reveal="right">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem]">
              <Image
                src={office.intro.image}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050404]/55 via-transparent to-transparent" />
              <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/20 bg-white/12 p-3.5 backdrop-blur-md">
                <p className="flex items-center gap-2 text-[0.76rem] font-bold text-white">
                  <MapPin className="h-4 w-4 text-gold" />
                  {address || (locale === "ar" ? "مكتب المؤسسة في الصين" : locale === "fr" ? "Notre bureau en Chine" : "Our office in China")}
                </p>
                <p className="mt-1 text-[0.7rem] text-white/60">
                  {locale === "ar"
                    ? "التنسيق المسبق مطلوب لترتيب الزيارة"
                    : locale === "fr"
                      ? "Une coordination préalable est requise pour les visites"
                      : "Advance coordination is required for visits"}
                </p>
              </div>
            </div>
            <div className="absolute -top-4 -start-3 hidden rounded-xl border border-navy/8 bg-white px-3 py-2 shadow-lg sm:block">
              <p className="font-latin text-[0.64rem] font-bold uppercase tracking-[0.16em] text-muted">
                {locale === "ar" ? "موقعنا" : locale === "fr" ? "NOTRE EMPLACEMENT" : "OUR LOCATION"}
              </p>
              <p className="text-[0.82rem] font-extrabold text-navy">{locale === "ar" ? "الصين" : locale === "fr" ? "Chine" : "China"}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container-page">
          <SectionHeading
            eyebrow={locale === "ar" ? "خدمات المكتب" : locale === "fr" ? "SERVICES DU BUREAU" : "OFFICE SERVICES"}
            title={locale === "ar" ? "ما يمكننا مساعدتك به في الصين" : locale === "fr" ? "Comment nous pouvons vous aider en Chine" : "How we can help you in China"}
            text={
              locale === "ar"
                ? "خدمات مصممة لجعل زيارتك وتعاملاتك في الصين أكثر تنظيماً ووضوحاً."
                : locale === "fr"
                  ? "Des services conçus pour rendre votre visite et vos démarches en Chine plus organisées et plus claires."
                  : "Services designed to make your visit and dealings in China more organised and clear."
            }
            align="center"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {office.services.map((service, index) => (
              <div
                key={service.id}
                className="group rounded-2xl border border-navy/8 bg-white p-5 transition hover:-translate-y-1 hover:border-brand/20 hover:shadow-lg"
                data-reveal
                style={{ ["--reveal-delay" as string]: `${index * 70}ms` }}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/[0.07] text-brand transition group-hover:bg-brand group-hover:text-white">
                  <Icon name={service.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-[0.96rem] font-bold text-navy">{t(service.title, locale)}</h3>
                <p className="mt-2 text-[0.83rem] leading-[1.85] text-muted">{t(service.text, locale)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-page">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow={t(office.galleryHeading.eyebrow, locale)}
              title={t(office.galleryHeading.title, locale)}
              text={t(office.galleryHeading.text, locale)}
            />
            <Link
              href={localePath(locale, "/gallery")}
              className="shrink-0 text-[0.82rem] font-bold text-brand transition hover:text-navy"
            >
              {dict.common.viewGallery}
            </Link>
          </div>
          <div className="mt-8">
            <GalleryGrid items={gallery} locale={locale} withFilters={false} />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#050404] py-16 text-white sm:py-20">
        <div className="pattern-grid absolute inset-0 opacity-25" aria-hidden="true" />
        <div className="container-page relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <span className="eyebrow">{t(office.visit.eyebrow, locale)}</span>
            <h2 className="mt-4 text-[1.8rem] font-extrabold leading-[1.3] sm:text-[2.2rem]">
              {t(office.visit.title, locale)}
            </h2>
            <p className="mt-4 max-w-xl text-[0.94rem] leading-[1.95] text-white/60">
              {t(office.visit.text, locale)}
            </p>
            <p className="mt-4 max-w-xl rounded-xl border border-white/10 bg-white/[0.04] p-3.5 text-[0.78rem] leading-relaxed text-white/45">
              {t(office.visit.note, locale)}
            </p>
            <Link href={localePath(locale, "/contact")} className="btn btn-gold mt-6">
              {dict.office.visit}
              <Arrow className="h-4 w-4" />
            </Link>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-gold/80">
              {dict.contact.channels}
            </p>
            <div className="mt-4">
              <ContactChannels locale={locale} settings={db.settings} compact variant="dark" />
            </div>
          </div>
        </div>
      </section>

      <div className="pt-16 sm:pt-20">
        <CtaSection
          locale={locale}
          title={t(office.cta.title, locale)}
          text={t(office.cta.text, locale)}
          primary={t(office.cta.primary, locale)}
          secondary={t(office.cta.secondary, locale)}
          image={office.cta.image}
          secondaryHref="/services"
        />
      </div>
    </>
  );
}
