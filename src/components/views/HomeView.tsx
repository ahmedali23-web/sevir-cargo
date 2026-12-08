import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { Database, Locale } from "@/lib/types";
import { dictionary, localePath } from "@/lib/i18n";
import { t } from "@/lib/utils";
import { Hero } from "@/components/site/Hero";
import { StatsStrip } from "@/components/site/StatsStrip";
import { FeatureCard } from "@/components/site/FeatureCard";
import { ServiceCard } from "@/components/site/ServiceCard";
import { JourneyTimeline } from "@/components/site/JourneyTimeline";
import { DurationSection } from "@/components/site/DurationSection";
import { VideoShowcase } from "@/components/site/VideoShowcase";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { ContactChannels } from "@/components/site/ContactChannels";
import { CtaSection } from "@/components/site/CtaSection";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SectionLink } from "@/components/site/SectionLink";
import { Icon } from "@/components/Icon";

export function HomeView({ locale, db }: { locale: Locale; db: Database }) {
  const home = db.home;
  const dict = dictionary[locale];
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  const services = db.services
    .filter((service) => service.published)
    .sort((a, b) => a.order - b.order);
  const gallery = db.gallery
    .filter((item) => item.published)
    .sort((a, b) => a.order - b.order);
  const faqs = db.faqs.filter((item) => item.published).sort((a, b) => a.order - b.order);
  const galleryPreview = gallery.slice(0, 5);

  return (
    <>
      <Hero
        locale={locale}
        content={home.hero}
        hasVideo={Boolean(home.video.videoUrl)}
      />
      <StatsStrip locale={locale} stats={home.stats} />

      {/* Features */}
      <section className="section relative overflow-hidden bg-white">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-paper to-transparent"
          aria-hidden="true"
        />
        <div className="container-page relative">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow={t(home.featuresSection.eyebrow, locale)}
              title={t(home.featuresSection.title, locale)}
              text={t(home.featuresSection.text, locale)}
            />
            <Link
              href={localePath(locale, "/about")}
              className="hidden shrink-0 items-center gap-2 rounded-full border border-navy/10 bg-white px-4 py-2.5 text-[0.82rem] font-bold text-navy transition hover:border-brand/30 hover:text-brand lg:inline-flex"
            >
              {locale === "ar" ? "تعرّف على المؤسسة" : locale === "fr" ? "À propos de l’entreprise" : "About the company"}
              <Arrow className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {home.features.map((feature, index) => (
              <FeatureCard key={feature.id} feature={feature} locale={locale} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section relative overflow-hidden bg-paper">
        <div className="pattern-dots pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="container-page relative">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow={t(home.servicesSection.eyebrow, locale)}
              title={t(home.servicesSection.title, locale)}
              text={t(home.servicesSection.text, locale)}
            />
            <SectionLink locale={locale} href="/services" className="shrink-0">
              {t(home.servicesSection.cta, locale)}
            </SectionLink>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} locale={locale} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="section relative overflow-hidden bg-white">
        <div className="container-page">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow={t(home.journey.eyebrow, locale)}
              title={t(home.journey.title, locale)}
              text={t(home.journey.text, locale)}
            />
            <SectionLink locale={locale} href="/journey" className="shrink-0">
              {t(home.journey.cta, locale)}
            </SectionLink>
          </div>

          <div className="mt-10">
            <JourneyTimeline
              steps={home.journey.steps}
              locale={locale}
              images={[
                "/images/china-office-team.webp",
                "/images/handshake.webp",
                "/images/warehouse.webp",
                "/images/forklift-loading.webp",
                "/images/ship-sunset-port.webp",
                "/images/nouakchott-people.webp",
              ]}
            />
          </div>
        </div>
      </section>

      <DurationSection locale={locale} content={home.duration} />

      {home.video.videoUrl && (
        <VideoShowcase
          locale={locale}
          eyebrow={t(home.video.eyebrow, locale)}
          title={t(home.video.title, locale)}
          text={t(home.video.text, locale)}
          poster={home.video.poster}
          videoUrl={home.video.videoUrl}
          caption={t(home.video.caption, locale)}
        />
      )}

      {/* Gallery preview */}
      <section className="section bg-paper">
        <div className="container-page">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow={t(home.gallerySection.eyebrow, locale)}
              title={t(home.gallerySection.title, locale)}
              text={t(home.gallerySection.text, locale)}
            />
            <SectionLink locale={locale} href="/gallery" className="shrink-0">
              {t(home.gallerySection.cta, locale)}
            </SectionLink>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {galleryPreview.map((item, index) => (
              <Link
                key={item.id}
                href={localePath(locale, "/gallery")}
                className={`group relative overflow-hidden rounded-xl bg-navy/10 ${
                  index === 0 ? "col-span-2 row-span-2 aspect-square lg:aspect-auto" : "aspect-[4/3]"
                }`}
                data-reveal="zoom"
              >
                <Image
                  src={item.type === "video" ? item.poster ?? item.src : item.src}
                  alt={t(item.title, locale)}
                  fill
                  sizes={index === 0 ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"}
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#050404]/85 via-transparent to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-3">
                  <span className="block text-[0.8rem] font-bold text-white">{t(item.title, locale)}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="section bg-white">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="relative" data-reveal="left">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] sm:aspect-[5/5]">
              <Image
                src={home.why.image}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050404]/70 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 end-4 max-w-[230px] rounded-2xl border border-white/50 bg-white/95 p-4 shadow-xl backdrop-blur sm:end-8">
              <p className="font-latin text-[2rem] font-semibold leading-none text-navy">
                45<span className="text-[0.8rem] font-bold text-gold"> {locale === "ar" ? "يوماً" : locale === "fr" ? "jours" : "days"}</span>
              </p>
              <p className="mt-1.5 text-[0.72rem] leading-relaxed text-muted">
                {locale === "ar"
                  ? "المدة التقديرية من تحرك السفينة حتى الوصول"
                  : locale === "fr"
                    ? "Délai estimé du départ du navire à l’arrivée"
                    : "Estimated transit from vessel departure to arrival"}
              </p>
            </div>
            <div className="absolute -start-3 top-6 hidden rounded-xl border border-navy/8 bg-white px-3 py-2 shadow-lg sm:block">
              <p className="flex items-center gap-2 text-[0.72rem] font-bold text-navy">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {locale === "ar" ? "مكتب في الصين" : locale === "fr" ? "Bureau en Chine" : "China office"}
              </p>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow={t(home.why.eyebrow, locale)}
              title={t(home.why.title, locale)}
              text={t(home.why.text, locale)}
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {home.why.items.map((item, index) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-navy/8 bg-paper/60 p-4"
                  data-reveal
                  style={{ ["--reveal-delay" as string]: `${index * 80}ms` }}
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-brand shadow-sm">
                    <Icon name={item.icon} className="h-4.5 w-4.5" />
                  </span>
                  <h3 className="mt-3 text-[0.92rem] font-bold text-navy">{t(item.title, locale)}</h3>
                  <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted">{t(item.text, locale)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-paper">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <SectionHeading
              eyebrow={t(home.faqSection.eyebrow, locale)}
              title={t(home.faqSection.title, locale)}
              text={t(home.faqSection.text, locale)}
            />
            <p
              className="mt-5 rounded-xl border border-navy/8 bg-white p-4 text-[0.8rem] leading-relaxed text-muted"
              data-reveal
            >
              {t(home.faqSection.note, locale)}
            </p>
            <SectionLink locale={locale} href="/contact" className="mt-5">
              {t(home.faqSection.cta, locale)}
            </SectionLink>
          </div>
          <div>
            <FaqAccordion items={faqs} locale={locale} />
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="relative overflow-hidden bg-[#050404] py-16 text-white sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -start-24 top-0 h-80 w-80 rounded-full bg-brand/15 blur-[120px]" />
          <div className="absolute -end-16 bottom-0 h-64 w-64 rounded-full bg-gold/8 blur-[100px]" />
          <div className="pattern-grid absolute inset-0 opacity-20" />
        </div>
        <div className="container-page relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
          <div>
            <SectionHeading
              eyebrow={t(home.contactSection.eyebrow, locale)}
              title={t(home.contactSection.title, locale)}
              text={t(home.contactSection.text, locale)}
              tone="light"
            />
            <Link href={localePath(locale, "/contact")} className="btn btn-gold mt-8">
              {dict.nav.contact}
              <Arrow className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-5 sm:p-7">
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-gold/80">
              {dict.contact.channels}
            </p>
            <p className="mt-2 text-[0.84rem] leading-relaxed text-white/55">{dict.contact.formNote}</p>
            <div className="mt-5">
              <ContactChannels locale={locale} settings={db.settings} variant="dark" />
            </div>
            <Link
              href={localePath(locale, "/journey")}
              className="mt-5 inline-flex items-center gap-1.5 text-[0.8rem] font-bold text-gold transition hover:text-gold/80"
            >
              {dict.nav.journey}
              <Arrow className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <div className="pt-16 sm:pt-20">
        <CtaSection
          locale={locale}
          title={t(home.cta.title, locale)}
          text={t(home.cta.text, locale)}
          primary={t(home.cta.primary, locale)}
          secondary={t(home.cta.secondary, locale)}
          image={home.cta.image}
        />
      </div>
    </>
  );
}
