import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import type { Database, Locale } from "@/lib/types";
import { dictionary, localePath } from "@/lib/i18n";
import { t } from "@/lib/utils";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CtaSection } from "@/components/site/CtaSection";
import { Icon } from "@/components/Icon";

const stepImages = [
  "/images/china-office-team.webp",
  "/images/handshake.webp",
  "/images/warehouse.webp",
  "/images/forklift-loading.webp",
  "/images/ship-sunset-port.webp",
  "/images/nouakchott-people.webp",
];

export function JourneyView({ locale, db }: { locale: Locale; db: Database }) {
  const page = db.pages.journey;
  const home = db.home;
  const dict = dictionary[locale];
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  const steps = home.journey.steps;

  return (
    <>
      <PageHero
        locale={locale}
        image={page.hero.image}
        eyebrow={t(page.hero.eyebrow, locale)}
        title={t(page.hero.title, locale)}
        text={t(page.hero.text, locale)}
        breadcrumb={dict.nav.journey}
      >
        <Link href={localePath(locale, "/contact")} className="btn btn-gold">
          {dict.common.inquire}
          <Arrow className="h-4 w-4" />
        </Link>
        <Link href={localePath(locale, "/services")} className="btn btn-ghost-light">
          {dict.common.allServices}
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

          <div className="relative mt-12">
            <div className="space-y-6 lg:space-y-10">
              {steps.map((step, index) => {
                const flipped = index % 2 === 1;
                return (
                  <article
                    key={step.id}
                    className={`relative grid gap-5 lg:grid-cols-2 lg:gap-12 ${flipped ? "" : ""}`}
                    data-reveal
                  >
                    <div className={flipped ? "lg:order-2 lg:ps-10" : "lg:pe-10 lg:text-end"}>
                      <div className="rounded-2xl border border-navy/8 bg-white p-5 shadow-[0_24px_60px_-48px_rgba(5,4,4,0.5)] sm:p-6">
                        <div className={`flex items-center gap-3 ${flipped ? "" : "lg:flex-row-reverse"}`}>
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/[0.07] text-brand">
                            <Icon name={step.icon} className="h-5 w-5" />
                          </span>
                          <div>
                            <p className="font-latin text-[0.66rem] font-bold uppercase tracking-[0.2em] text-gold">
                              {dict.journey.step} {String(index + 1).padStart(2, "0")}
                            </p>
                            <h2 className="text-[1.05rem] font-bold leading-snug text-navy">
                              {t(step.title, locale)}
                            </h2>
                          </div>
                        </div>
                        <p className="mt-3 text-[0.88rem] leading-[1.9] text-ink-soft">{t(step.text, locale)}</p>
                        <div className={`mt-4 flex items-center gap-2 ${flipped ? "" : "lg:justify-end"}`}>
                          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gold/20">
                            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                          </span>
                          <span className="text-[0.72rem] font-semibold text-muted">
                            {index === steps.length - 1
                              ? locale === "ar"
                                ? "الوصول إلى موريتانيا"
                                : locale === "fr"
                                  ? "Arrivée en Mauritanie"
                                  : "Arrival in Mauritania"
                              : locale === "ar"
                                ? "نتابع معك حتى المرحلة التالية"
                                : locale === "fr"
                                  ? "Nous vous suivons jusqu’à l’étape suivante"
                                  : "We follow through to the next stage"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className={flipped ? "lg:order-1" : ""}>
                      <div className={`relative aspect-[16/10] overflow-hidden bg-navy/10 ${index === 1 ? "rounded-[2rem]" : "rounded-2xl"}`}>
                        <Image
                          src={stepImages[index] ?? stepImages[0]}
                          alt=""
                          fill
                          sizes="(max-width: 1024px) 100vw, 45vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#050404]/50 via-transparent to-transparent" />
                        <span className="absolute bottom-3 start-3 rounded-full border border-white/20 bg-black/25 px-2.5 py-1 font-latin text-[0.64rem] font-bold text-white/85 backdrop-blur">
                          {String(index + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
                        </span>
                      </div>
                    </div>

                    <span
                      className="absolute start-0 top-6 hidden h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-gold lg:start-1/2 lg:flex"
                      aria-hidden="true"
                    />
                  </article>
                );
              })}
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl border border-gold/25 bg-gold/[0.06] p-6 text-center sm:flex-row sm:justify-between sm:text-start">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gold text-[#050404]">
                <Clock className="h-7 w-7" />
              </span>
              <div>
                <p className="text-[1.1rem] font-extrabold text-navy">{dict.journey.durationValue}</p>
                <p className="mt-0.5 text-[0.82rem] text-ink-soft">{dict.journey.durationNote}</p>
              </div>
            </div>
            <p className="max-w-md text-[0.8rem] leading-relaxed text-muted">{t(page.note, locale)}</p>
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
        secondaryHref="/contact"
      />
    </>
  );
}
