import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Anchor, Building2, Clock, Play } from "lucide-react";
import type { HomeContent, Locale } from "@/lib/types";
import { dictionary, localePath } from "@/lib/i18n";
import { t } from "@/lib/utils";
import { RouteMap } from "./RouteMap";

export function Hero({
  locale,
  content,
  hasVideo,
}: {
  locale: Locale;
  content: HomeContent["hero"];
  hasVideo: boolean;
}) {
  const dict = dictionary[locale];
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section className="bg-paper px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="relative isolate flex min-h-[calc(100svh-116px)] flex-col justify-center overflow-hidden rounded-[2rem] bg-[#050404] text-white sm:min-h-[calc(100svh-128px)] sm:rounded-[2.5rem] lg:min-h-[720px]">
      <Image
        src={content.image}
        alt={locale === "ar" ? "سفينة حاويات في عرض البحر" : locale === "fr" ? "Navire porte-conteneurs en mer" : "Container ship at sea"}
        fill
        priority
        sizes="100vw"
        className="animate-hero-pan object-cover object-[58%_center]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050404] via-[#050404]/82 to-[#050404]/25 rtl:bg-gradient-to-l" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050404] via-transparent to-[#050404]/35" />
      <div className="pattern-grid absolute inset-0 opacity-35" aria-hidden="true" />
      <div className="pointer-events-none absolute -start-32 top-1/3 h-96 w-96 rounded-full bg-brand/18 blur-[130px]" aria-hidden="true" />
      <div className="pointer-events-none absolute end-1/4 top-16 h-64 w-64 rounded-full bg-gold/8 blur-[100px]" aria-hidden="true" />

      <div className="container-page relative z-10 grid w-full items-center gap-10 py-14 sm:py-16 lg:grid-cols-12 lg:gap-8 lg:py-24">
        <div className="max-w-[720px] lg:col-span-7">
          <div className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
            </span>
            <span className="text-[0.72rem] font-semibold tracking-wide text-white/85 sm:text-[0.78rem]">
              {t(content.eyebrow, locale)}
            </span>
          </div>

          <h1
            className="mt-6 text-shadow-hero animate-fade-up text-[2.45rem] font-extrabold leading-[1.16] sm:text-[3.4rem] lg:text-[4.15rem] xl:text-[4.55rem]"
            style={{ animationDelay: "90ms" }}
          >
            {t(content.title, locale)}
            <span className="mt-1 block text-gradient-gold sm:mt-2">{t(content.highlight, locale)}</span>
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-[600px] text-[0.97rem] leading-[2] text-white/68 sm:text-[1.06rem] lg:leading-[2.05]"
            style={{ animationDelay: "180ms" }}
          >
            {t(content.text, locale)}
          </p>

          <div className="animate-fade-up mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: "270ms" }}>
            <Link href={localePath(locale, "/services")} className="btn btn-gold btn-lg">
              {t(content.primaryCta, locale)}
              <Arrow className="h-4 w-4" />
            </Link>
            <Link href={localePath(locale, "/contact")} className="btn btn-ghost-light btn-lg">
              {t(content.secondaryCta, locale)}
            </Link>
            {hasVideo && (
              <a
                href="#official-video"
                className="group ms-1 inline-flex items-center gap-3 rounded-full py-2 pe-4 ps-1 text-[0.82rem] font-semibold text-white/70 transition hover:text-white"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 transition group-hover:border-gold/60 group-hover:bg-gold/15">
                  <Play className="ms-0.5 h-3.5 w-3.5 fill-current" />
                </span>
                {dict.common.watchFilm}
              </a>
            )}
          </div>

          <div
            className="animate-fade-up mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/12 pt-5 text-[0.76rem] text-white/55 sm:text-[0.8rem]"
            style={{ animationDelay: "360ms" }}
          >
            <span className="inline-flex items-center gap-2">
              <Building2 className="h-4 w-4 text-gold" />
              {locale === "ar" ? "مكتب لاستقبالكم في الصين" : locale === "fr" ? "Un bureau en Chine pour vous accueillir" : "A China office to receive you"}
            </span>
            {null}
            <span className="inline-flex items-center gap-2">
              <Anchor className="h-4 w-4 text-gold" />
              {locale === "ar" ? "شحن بحري إلى موريتانيا" : locale === "fr" ? "Fret maritime vers la Mauritanie" : "Sea freight to Mauritania"}
            </span>
            {null}
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-gold" />
              {locale === "ar" ? "45 يوماً تقريباً" : locale === "fr" ? "Environ 45 jours" : "Approx. 45 days"}
            </span>
          </div>
        </div>

        <div className="relative lg:col-span-5 lg:ps-2">
          <div className="route-3d relative mx-auto max-w-[460px] lg:ms-auto lg:me-0">
            <RouteMap
              locale={locale}
              from={t(content.routeFrom, locale)}
              to={t(content.routeTo, locale)}
              note={t(content.routeNote, locale)}
              title={t(content.cardTitle, locale)}
              text={t(content.cardText, locale)}
            />
            <div className="animate-float absolute -bottom-5 -start-3 z-20 hidden items-center gap-3 rounded-2xl border border-white/15 bg-[#050404]/85 px-4 py-3 shadow-2xl backdrop-blur-xl sm:flex">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold/15 text-gold">
                <Anchor className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-white/45">
                  {locale === "ar" ? "الرحلة البحرية" : locale === "fr" ? "VOYAGE MARITIME" : "SEA JOURNEY"}
                </span>
                <span className="block text-[0.82rem] font-bold text-white">
                  {locale === "ar" ? "الصين ← موريتانيا" : locale === "fr" ? "Chine → Mauritanie" : "China → Mauritania"}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="container-page relative z-10 hidden pb-6 lg:block">
        <div className="flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-white/35">
          {locale === "ar" ? "مرّر للاستكشاف" : locale === "fr" ? "DÉFILER POUR EXPLORER" : "SCROLL TO EXPLORE"}
        </div>
      </div>
      </div>
    </section>
  );
}
