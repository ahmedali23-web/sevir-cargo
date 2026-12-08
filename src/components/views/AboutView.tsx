import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { Database, Locale } from "@/lib/types";
import { dictionary, localePath } from "@/lib/i18n";
import { t, tl } from "@/lib/utils";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CtaSection } from "@/components/site/CtaSection";
import { Icon } from "@/components/Icon";

export function AboutView({ locale, db }: { locale: Locale; db: Database }) {
  const about = db.about;
  const dict = dictionary[locale];
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  const paragraphs = tl(about.story.paragraphs, locale);
  const commitments = tl(about.commitments.items, locale);

  return (
    <>
      <PageHero
        locale={locale}
        image={about.hero.image}
        eyebrow={t(about.hero.eyebrow, locale)}
        title={t(about.hero.title, locale)}
        text={t(about.hero.text, locale)}
        breadcrumb={dict.nav.about}
      >
        <Link href={localePath(locale, "/services")} className="btn btn-gold">
          {dict.common.allServices}
          <Arrow className="h-4 w-4" />
        </Link>
        <Link href={localePath(locale, "/contact")} className="btn btn-ghost-light">
          {dict.common.inquire}
        </Link>
      </PageHero>

      {/* Story */}
      <section className="section bg-white">
        <div className="container-page grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div className="relative" data-reveal="left">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem]">
              <Image
                src={about.story.image}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050404]/55 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-5 end-5 rounded-2xl border border-navy/8 bg-white p-4 shadow-xl">
              <p className="flex items-center gap-2 text-[0.78rem] font-bold text-navy">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <Icon name="globe" className="h-4 w-4" />
                </span>
                {locale === "ar" ? "الصين ← موريتانيا" : locale === "fr" ? "Chine → Mauritanie" : "China → Mauritania"}
              </p>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow={t(about.story.eyebrow, locale)}
              title={t(about.story.title, locale)}
              text={t(about.story.text, locale)}
            />
            <div className="prose-site mt-6 space-y-4">
              {paragraphs.map((paragraph, index) => (
                <p key={index} data-reveal style={{ ["--reveal-delay" as string]: `${index * 70}ms` }}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="relative overflow-hidden bg-[#050404] text-white">
        <Image src={about.mission.image} alt="" fill sizes="100vw" className="object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050404] via-[#050404]/92 to-[#050404]/60 rtl:bg-gradient-to-l" />
        <div className="pattern-grid absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="container-page relative py-16 sm:py-20 lg:py-24">
          <div className="max-w-3xl">
            <span className="eyebrow" data-reveal>
              {t(about.mission.eyebrow, locale)}
            </span>
            <h2
              className="mt-4 text-[1.9rem] font-extrabold leading-[1.3] sm:text-[2.4rem]"
              data-reveal
              style={{ ["--reveal-delay" as string]: "80ms" }}
            >
              {t(about.mission.title, locale)}
            </h2>
            <p
              className="mt-5 text-[0.98rem] leading-[2] text-white/65"
              data-reveal
              style={{ ["--reveal-delay" as string]: "150ms" }}
            >
              {t(about.mission.text, locale)}
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-paper">
        <div className="container-page">
          <SectionHeading
            eyebrow={locale === "ar" ? "قيمنا" : locale === "fr" ? "NOS VALEURS" : "OUR VALUES"}
            title={locale === "ar" ? "مبادئ نعمل بها" : locale === "fr" ? "Les principes qui nous guident" : "The principles we work by"}
            text={
              locale === "ar"
                ? "قيم واضحة تنعكس على طريقة تعاملنا مع كل عميل وكل شحنة."
                : locale === "fr"
                  ? "Des valeurs claires qui se reflètent dans notre relation avec chaque client et chaque expédition."
                  : "Clear values reflected in how we treat every client and every shipment."
            }
            align="center"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((value, index) => (
              <div
                key={value.id}
                className="group rounded-2xl border border-navy/8 bg-white p-6 shadow-[0_20px_50px_-42px_rgba(5,4,4,0.45)] transition hover:-translate-y-1 hover:border-brand/20 hover:shadow-lg"
                data-reveal
                style={{ ["--reveal-delay" as string]: `${index * 70}ms` }}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/[0.07] text-brand transition group-hover:bg-brand group-hover:text-white">
                  <Icon name={value.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-[1rem] font-bold text-navy">{t(value.title, locale)}</h3>
                <p className="mt-2 text-[0.84rem] leading-[1.85] text-muted">{t(value.text, locale)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitments */}
      <section className="section bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <SectionHeading
            eyebrow={t(about.commitments.eyebrow, locale)}
            title={t(about.commitments.title, locale)}
            text={t(about.commitments.text, locale)}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {commitments.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3 rounded-xl border border-navy/8 bg-paper/60 p-4"
                data-reveal
                style={{ ["--reveal-delay" as string]: `${(index % 2) * 80}ms` }}
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-[#8a6a1f]">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
                <p className="text-[0.87rem] leading-relaxed text-ink-soft">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        locale={locale}
        title={t(about.cta.title, locale)}
        text={t(about.cta.text, locale)}
        primary={t(about.cta.primary, locale)}
        secondary={t(about.cta.secondary, locale)}
        image={about.cta.image}
      />
    </>
  );
}
