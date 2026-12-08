import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import type { CSSProperties } from "react";
import type { HomeContent, Locale } from "@/lib/types";
import { localePath } from "@/lib/i18n";
import { t } from "@/lib/utils";
import { ContainerStackArt } from "./ContainerStackArt";

export function DurationSection({
  locale,
  content,
}: {
  locale: Locale;
  content: HomeContent["duration"];
}) {
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  return (
    <section className="bg-paper px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#050404] text-white sm:rounded-[2.5rem]">
      <Image
        src={content.image}
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center opacity-[0.18]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050404] via-[#050404]/94 to-[#050404]/74" />
      <div className="pattern-grid absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="pointer-events-none absolute -start-24 top-1/4 h-72 w-72 rounded-full bg-brand/15 blur-[110px]" />

      <div className="container-page relative grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:py-24">
        <div className="max-w-xl">
          <span className="eyebrow" data-reveal>
            {t(content.eyebrow, locale)}
          </span>
          <h2
            className="mt-5 text-[1.9rem] font-extrabold leading-[1.3] text-white sm:text-[2.5rem]"
            data-reveal
            style={{ "--reveal-delay": "80ms" } as CSSProperties}
          >
            {t(content.title, locale)}
          </h2>
          <p
            className="mt-4 text-[0.95rem] leading-[1.95] text-white/60"
            data-reveal
            style={{ "--reveal-delay": "150ms" } as CSSProperties}
          >
            {t(content.text, locale)}
          </p>

          <div className="mt-8 flex items-end gap-4" data-reveal style={{ "--reveal-delay": "220ms" } as CSSProperties}>
            <div className="relative">
              <span
                className="duration-ghost pointer-events-none absolute inset-0 select-none font-latin text-[6.5rem] font-semibold leading-none tracking-tighter text-transparent sm:text-[9rem]"
                aria-hidden="true"
              >
                {content.value}
              </span>
              <span className="duration-number relative font-latin text-[6.5rem] font-semibold leading-[0.85] tracking-tighter sm:text-[9rem]">
                {content.value}
              </span>
            </div>
            <div className="pb-2">
              <span className="block text-[1.35rem] font-extrabold text-white sm:text-[1.6rem]">
                {t(content.unit, locale)}
              </span>
              <span className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-2.5 py-1 text-[0.65rem] font-semibold text-white/60">
                <Clock className="h-3 w-3 text-gold" />
                {t(content.note, locale)}
              </span>
              <Link
                href={localePath(locale, "/air-freight")}
                className="mt-3 inline-flex items-center gap-1.5 text-[0.82rem] font-bold text-gold transition hover:text-gold/80"
              >
                {locale === "ar"
                  ? "تحتاج سرعة أكبر؟ جرّب الشحن الجوي (12–15 يومًا)"
                  : locale === "fr"
                    ? "Besoin de rapidité ? Essayez le fret aérien (12–15 jours)"
                    : "Need it faster? Try air freight (12–15 days)"}
                <Arrow className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="relative" data-reveal="right">
          <ContainerStackArt className="mx-auto h-auto w-full max-w-[520px]" />
          <div className="absolute bottom-6 end-0 hidden rounded-2xl border border-white/12 bg-[#050404]/80 px-4 py-3 backdrop-blur-xl sm:block">
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-gold/80">
              {locale === "ar" ? "المدة التقديرية" : locale === "fr" ? "DÉLAI ESTIMÉ" : "ESTIMATED TRANSIT"}
            </p>
            <p className="mt-1 font-latin text-[1.4rem] font-semibold text-white">
              45 <span className="text-[0.78rem] font-medium text-white/50">{locale === "fr" ? "JOURS" : "DAYS"}</span>
            </p>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
