import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { Database, Locale } from "@/lib/types";
import { dictionary, localePath } from "@/lib/i18n";
import { tl, t } from "@/lib/utils";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CtaSection } from "@/components/site/CtaSection";
import { Icon } from "@/components/Icon";

export function ServicesView({ locale, db }: { locale: Locale; db: Database }) {
  const page = db.pages.services;
  const dict = dictionary[locale];
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  const services = db.services
    .filter((service) => service.published)
    .sort((a, b) => a.order - b.order);

  return (
    <>
      <PageHero
        locale={locale}
        image={page.hero.image}
        eyebrow={t(page.hero.eyebrow, locale)}
        title={t(page.hero.title, locale)}
        text={t(page.hero.text, locale)}
        breadcrumb={dict.nav.services}
      >
        <Link href={localePath(locale, "/contact")} className="btn btn-gold">
          {dict.common.inquire}
          <Arrow className="h-4 w-4" />
        </Link>
        <Link href={localePath(locale, "/journey")} className="btn btn-ghost-light">
          {dict.nav.journey}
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

          <nav className="mt-8 flex flex-wrap justify-center gap-2" aria-label={dict.nav.services}>
            {services.map((service, index) => (
              <a
                key={service.id}
                href={`#${service.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-paper px-3.5 py-2 text-[0.76rem] font-bold text-ink-soft transition hover:border-brand/30 hover:bg-white hover:text-brand"
              >
                <span className="font-latin text-[0.68rem] text-gold">{String(index + 1).padStart(2, "0")}</span>
                {t(service.title, locale)}
              </a>
            ))}
          </nav>

          <div className="mt-14 space-y-14 sm:space-y-16">
            {services.map((service, index) => {
              const features = tl(service.features, locale);
              const flipped = index % 2 === 1;
              return (
                <article
                  key={service.id}
                  id={service.slug}
                  className="scroll-mt-28 grid items-center gap-8 lg:grid-cols-2 lg:gap-12"
                >
                  <div
                    className={`relative ${flipped ? "lg:order-2" : ""}`}
                    data-reveal={flipped ? "right" : "left"}
                  >
                    <div className={`relative aspect-[16/11] overflow-hidden border border-navy/8 bg-navy/10 shadow-[0_30px_70px_-45px_rgba(5,4,4,0.55)] ${service.id === "svc-office" ? "rounded-[2.5rem]" : "rounded-[1.5rem]"}`}>
                      <Image
                        src={service.image}
                        alt={t(service.title, locale)}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050404]/45 via-transparent to-transparent" />
                      <span className="absolute start-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-black/25 text-white backdrop-blur">
                        <Icon name={service.icon} className="h-5 w-5" />
                      </span>
                    </div>
                    <span className="absolute -bottom-3 end-5 rounded-full border border-navy/8 bg-white px-3 py-1 text-[0.68rem] font-bold text-navy shadow-sm">
                      {dict.common.service} {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className={flipped ? "lg:order-1" : ""} data-reveal={flipped ? "left" : "right"}>
                    <span className="font-latin text-[0.7rem] font-bold tracking-[0.22em] text-gold">
                      {String(index + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                    </span>
                    <h2 className="mt-3 text-[1.5rem] font-extrabold leading-[1.35] text-navy sm:text-[1.85rem]">
                      {t(service.title, locale)}
                    </h2>
                    <p className="mt-4 text-[0.93rem] leading-[1.95] text-ink-soft">
                      {t(service.description, locale)}
                    </p>
                    {features.length > 0 && (
                      <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                        {features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5 text-[0.84rem] leading-relaxed text-ink-soft">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/[0.08] text-brand">
                              <Check className="h-3 w-3" strokeWidth={2.5} />
                            </span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    )}
                    <Link
                      href={localePath(locale, "/contact")}
                      className="mt-6 inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white px-4 py-2.5 text-[0.82rem] font-bold text-navy transition hover:border-brand/30 hover:text-brand"
                    >
                      {locale === "ar" ? "تواصل بخصوص هذه الخدمة" : locale === "fr" ? "Nous contacter pour ce service" : "Contact us about this service"}
                      <Arrow className="h-3.5 w-3.5" />
                    </Link>
                    {service.id === "svc-sea" && (
                      <Link
                        href={localePath(locale, "/air-freight")}
                        className="ms-2 mt-6 inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/[0.06] px-4 py-2.5 text-[0.82rem] font-bold text-brand transition hover:border-brand/40 hover:bg-brand/[0.1]"
                      >
                        <Icon name="plane" className="h-4 w-4" />
                        {t(db.pages.air.hero.title, locale)}
                        <Arrow className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaSection
        locale={locale}
        title={locale === "ar" ? "لست متأكداً من الخدمة المناسبة؟" : locale === "fr" ? "Vous ne savez pas quel service choisir ?" : "Not sure which service fits?"}
        text={
          locale === "ar"
            ? "أخبرنا بطبيعة بضاعتك واحتياجك، وسنوضح لك المسار الأنسب دون التزام."
            : locale === "fr"
              ? "Indiquez-nous la nature de vos marchandises et vos besoins, et nous vous proposerons la démarche la plus adaptée, sans engagement."
              : "Tell us about your goods and requirements, and we will outline the most suitable route with no obligation."
        }
        primary={locale === "ar" ? "أرسل استفسارك" : locale === "fr" ? "Envoyez votre demande" : "Send your enquiry"}
        secondary={locale === "ar" ? "رحلة الشحن" : locale === "fr" ? "Le parcours d’expédition" : "The shipping journey"}
        image="/images/port-sunset.webp"
        secondaryHref="/journey"
      />
    </>
  );
}
