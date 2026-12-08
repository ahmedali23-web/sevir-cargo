import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react";
import type { Database, Locale } from "@/lib/types";
import { dictionary, localePath } from "@/lib/i18n";
import { tl, t, whatsappHref } from "@/lib/utils";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { FeatureCard } from "@/components/site/FeatureCard";
import { JourneyTimeline } from "@/components/site/JourneyTimeline";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { ServiceCard } from "@/components/site/ServiceCard";
import { CtaSection } from "@/components/site/CtaSection";
import { Icon } from "@/components/Icon";

const STAGE_IMAGES = [
  "/images/office-roundtable.webp",
  "/images/warehouse.webp",
  "/images/forklift-loading.webp",
  "/images/uld-loader.webp",
  "/images/cargo-plane-sky.webp",
  "/images/nouakchott-people.webp",
];

export function AirFreightView({ locale, db }: { locale: Locale; db: Database }) {
  const page = db.pages.air;
  const dict = dictionary[locale];
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  const waMessage =
    locale === "ar"
      ? "مرحبًا، أرغب في الاستفسار عن خدمة الشحن الجوي من الصين إلى موريتانيا."
      : locale === "fr"
        ? "Bonjour, je souhaite des informations sur le fret aérien de la Chine vers la Mauritanie."
        : "Hello, I would like to enquire about air freight from China to Mauritania.";
  const waHref = db.settings.contact.whatsapp
    ? whatsappHref(db.settings.contact.whatsapp, waMessage)
    : localePath(locale, "/contact");
  const waLabel =
    locale === "ar"
      ? "طلب معلومات الشحن الجوي عبر واتساب"
      : locale === "fr"
        ? "Demander des infos sur le fret aérien sur WhatsApp"
        : "Request air freight info on WhatsApp";

  const related = db.services
    .filter((service) => ["svc-sea", "svc-air"].includes(service.id))
    .sort((a, b) => a.order - b.order);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: t(page.hero.title, locale),
    description: t(page.hero.text, locale),
    serviceType: locale === "ar" ? "شحن جوي" : locale === "fr" ? "Fret aérien" : "Air freight",
    provider: {
      "@type": "Organization",
      name: t(db.settings.brand.name, locale),
    },
    areaServed: [
      { "@type": "Country", name: locale === "ar" ? "موريتانيا" : locale === "fr" ? "Mauritanie" : "Mauritania" },
      { "@type": "Country", name: locale === "ar" ? "الصين" : locale === "fr" ? "Chine" : "China" },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <PageHero
        locale={locale}
        image={page.hero.image}
        eyebrow={t(page.hero.eyebrow, locale)}
        title={t(page.hero.title, locale)}
        text={t(page.hero.text, locale)}
        breadcrumb={locale === "ar" ? "الشحن الجوي" : locale === "fr" ? "Fret aérien" : "Air Freight"}
      >
        <a href={waHref} target="_blank" rel="noreferrer" className="btn btn-gold">
          <MessageCircle className="h-4 w-4" />
          {waLabel}
        </a>
        <Link href={localePath(locale, "/services")} className="btn btn-ghost-light">
          {dict.nav.services}
          <Arrow className="h-4 w-4" />
        </Link>
      </PageHero>

      <section className="section bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow={t(page.intro.eyebrow, locale)}
            title={t(page.intro.title, locale)}
            text={t(page.intro.text, locale)}
            align="center"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {page.features.map((feature, index) => (
              <FeatureCard key={feature.id} feature={feature} locale={locale} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container-page">
          <SectionHeading
            eyebrow={t(page.goods.eyebrow, locale)}
            title={t(page.goods.title, locale)}
            text={t(page.goods.text, locale)}
            align="center"
          />
          <div className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {tl(page.goods.items, locale).map((item, index) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-navy/8 bg-white p-4 shadow-[0_18px_45px_-38px_rgba(5,4,4,0.4)]"
                data-reveal
                style={{ ["--reveal-delay" as string]: `${index * 60}ms` }}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand/[0.08] text-brand">
                  <Check className="h-4 w-4" strokeWidth={2.5} />
                </span>
                <span className="text-[0.92rem] font-bold leading-snug text-navy">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow={t(page.stages.eyebrow, locale)}
            title={t(page.stages.title, locale)}
            text={t(page.stages.text, locale)}
            align="center"
          />
          <div className="mt-10">
            <JourneyTimeline steps={page.stages.steps} images={STAGE_IMAGES} locale={locale} />
          </div>
        </div>
      </section>

      <section className="bg-paper px-3 pb-3 sm:px-5 sm:pb-5">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#050404] text-white sm:rounded-[2.5rem]">
          <div className="pointer-events-none absolute -end-24 -top-24 h-72 w-72 rounded-full bg-brand/15 blur-[110px]" aria-hidden="true" />
          <div className="container-page relative grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:py-20">
            <div>
              <span className="eyebrow" data-reveal>
                {t(page.speed.eyebrow, locale)}
              </span>
              <h2
                className="mt-4 text-[1.9rem] font-extrabold leading-[1.3] text-white sm:text-[2.4rem]"
                data-reveal
                style={{ ["--reveal-delay" as string]: "80ms" }}
              >
                {t(page.speed.title, locale)}
              </h2>
              <p
                className="mt-4 max-w-xl text-[0.95rem] leading-[1.95] text-white/60"
                data-reveal
                style={{ ["--reveal-delay" as string]: "150ms" }}
              >
                {t(page.speed.text, locale)}
              </p>
              <ul className="mt-7 space-y-3">
                {tl(page.speed.points, locale).map((point, index) => (
                  <li
                    key={point}
                    className="flex items-center gap-3 text-[0.95rem] font-semibold text-white/85"
                    data-reveal
                    style={{ ["--reveal-delay" as string]: `${200 + index * 70}ms` }}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-white/12" data-reveal="right">
              <Image
                src="/images/pallet-loader.webp"
                alt={t(page.hero.title, locale)}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050404]/45 via-transparent to-transparent" aria-hidden="true" />
              <span className="absolute bottom-4 start-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-black/30 text-gold backdrop-blur">
                <Icon name="plane" className="h-6 w-6" />
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow={t(page.transit.eyebrow, locale)}
            title={t(page.transit.title, locale)}
            text={t(page.transit.text, locale)}
            align="center"
          />
          <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            <div className="rounded-[2rem] border border-navy/8 bg-paper p-6 text-center sm:p-8" data-reveal>
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-navy/[0.06] text-navy">
                <Icon name="ship" className="h-6 w-6" />
              </span>
              <p className="font-latin mt-4 text-[3.2rem] font-semibold leading-none tracking-tighter text-navy">
                {page.transit.seaValue}
              </p>
              <p className="mt-1 text-[0.85rem] font-bold text-muted">{t(page.transit.seaUnit, locale)}</p>
              <p className="mt-2 text-[0.95rem] font-extrabold text-navy">{t(page.transit.seaLabel, locale)}</p>
            </div>
            <div
              className="relative overflow-hidden rounded-[2rem] bg-[#050404] p-6 text-center text-white sm:p-8"
              data-reveal
              style={{ ["--reveal-delay" as string]: "90ms" }}
            >
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-gold">
                <Icon name="plane" className="h-6 w-6" />
              </span>
              <p className="mt-4 text-[2.2rem] font-extrabold leading-none text-gold">
                {t(page.transit.airValue, locale)}
              </p>
              <p className="mt-3 text-[0.95rem] font-extrabold">{t(page.transit.airLabel, locale)}</p>
            </div>
          </div>
          <p className="mx-auto mt-5 max-w-xl text-center text-[0.85rem] text-muted" data-reveal>
            {t(page.transit.note, locale)}
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow={t(page.faqs.eyebrow, locale)}
            title={t(page.faqs.title, locale)}
            align="center"
          />
          <div className="mx-auto mt-10 max-w-3xl">
            <FaqAccordion
              items={page.faqs.items.map((item, index) => ({
                ...item,
                id: `air-faq-${index + 1}`,
                order: index + 1,
                published: true,
              }))}
              locale={locale}
            />
          </div>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container-page">
          <SectionHeading
            eyebrow={locale === "ar" ? "خدمات ذات صلة" : locale === "fr" ? "SERVICES ASSOCIÉS" : "RELATED SERVICES"}
            title={
              locale === "ar"
                ? "اختر طريقة الشحن الأنسب لبضاعتك"
                : locale === "fr"
                  ? "Choisissez le mode d’expédition adapté à vos marchandises"
                  : "Choose the shipping method that fits your cargo"
            }
            align="center"
          />
          <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2">
            {related.map((service, index) => (
              <ServiceCard key={service.id} service={service} locale={locale} index={index} />
            ))}
          </div>
          <div className="mt-10 text-center" data-reveal>
            <a href={waHref} target="_blank" rel="noreferrer" className="btn btn-gold">
              <MessageCircle className="h-4 w-4" />
              {waLabel}
            </a>
          </div>
        </div>
      </section>

      <CtaSection
        locale={locale}
        title={t(page.cta.title, locale)}
        text={t(page.cta.text, locale)}
        primary={t(page.cta.primary, locale)}
        secondary={t(page.cta.secondary, locale)}
        image={page.cta.image}
        secondaryHref="/services#sea-freight"
      />
    </>
  );
}
