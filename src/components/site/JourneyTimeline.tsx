"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { JourneyStep, Locale } from "@/lib/types";
import { t } from "@/lib/utils";
import { Icon } from "@/components/Icon";

export function JourneyTimeline({
  steps,
  images,
  locale,
}: {
  steps: JourneyStep[];
  images: string[];
  locale: Locale;
}) {
  const [active, setActive] = useState(0);
  const step = steps[active];
  if (!step) return null;

  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  const PrevIcon = locale === "ar" ? ArrowRight : ArrowLeft;
  const prev = () => setActive((current) => (current - 1 + steps.length) % steps.length);
  const next = () => setActive((current) => (current + 1) % steps.length);

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#050404] text-white shadow-[0_40px_100px_-50px_rgba(0,0,0,0.8)]" data-reveal="zoom">
      <div className="grid lg:grid-cols-[0.92fr_1.08fr]">
        <div className="relative order-2 p-5 sm:p-7 lg:order-1 lg:p-8">
          <div className="mb-5 flex items-center justify-between gap-3">
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-gold/80">
              {locale === "ar" ? "مراحل الرحلة" : locale === "fr" ? "ÉTAPES DU PARCOURS" : "JOURNEY STAGES"}
            </p>
            <span className="font-latin text-[0.7rem] text-white/35">
              {String(active + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
            </span>
          </div>

          <div className="flex flex-col gap-1.5 lg:gap-0">
            {steps.map((item, index) => {
              const isActive = index === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-pressed={isActive}
                  className={`group relative flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-start transition-all duration-300 lg:gap-3.5 lg:rounded-none lg:border-0 lg:px-0 lg:py-3 lg:pe-3 ${
                    isActive
                      ? "border-gold/40 bg-white/10 lg:border-0 lg:bg-transparent"
                      : "border-white/10 bg-white/[0.03] hover:bg-white/5 lg:border-0 lg:bg-transparent lg:hover:bg-transparent"
                  }`}
                >
                  <span
                    className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-[0.72rem] font-bold transition-all duration-300 lg:h-10 lg:w-10 ${
                      isActive
                        ? "border-gold bg-gold text-[#050404] shadow-[0_0_0_5px_rgba(253,202,5,0.12)]"
                        : "border-white/18 bg-[#050404] text-white/50 group-hover:border-gold/40 group-hover:text-gold"
                    }`}
                  >
                    {isActive ? <Check className="h-4 w-4" /> : String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0">
                    <span
                      className={`block text-[0.92rem] font-bold leading-snug transition-colors lg:text-[0.9rem] ${
                        isActive ? "text-white" : "text-white/50 group-hover:text-white/80"
                      }`}
                    >
                      {t(item.title, locale)}
                    </span>
                    <span className={`mt-0.5 block text-[0.78rem] leading-snug lg:text-[0.72rem] ${isActive ? "text-white/45" : "text-white/25"}`}>
                      {t(item.text, locale).slice(0, 78)}
                      {t(item.text, locale).length > 78 ? "…" : ""}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 lg:mt-6 lg:pt-5">
            <button
              type="button"
              onClick={prev}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/60 transition hover:border-gold/50 hover:text-gold"
              aria-label={locale === "ar" ? "المرحلة السابقة" : locale === "fr" ? "Étape précédente" : "Previous stage"}
            >
              <PrevIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/60 transition hover:border-gold/50 hover:text-gold"
              aria-label={locale === "ar" ? "المرحلة التالية" : locale === "fr" ? "Étape suivante" : "Next stage"}
            >
              <Arrow className="h-4 w-4" />
            </button>
            <span className="ms-2 hidden text-[0.72rem] text-white/30 sm:inline">
              {locale === "ar" ? "استخدم الأسهم للتنقل بين المراحل" : locale === "fr" ? "Utilisez les flèches pour parcourir les étapes" : "Use the arrows to explore the stages"}
            </span>
          </div>
        </div>

        <div className="group relative order-1 min-h-[260px] overflow-hidden sm:min-h-[340px] lg:order-2 lg:min-h-[500px]">
          <Image
            key={images[active] ?? images[0]}
            src={images[active] ?? images[0] ?? "/images/port-loading.webp"}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="animate-scale-in object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050404] via-[#050404]/55 to-[#050404]/10" />
          <div className="pattern-grid absolute inset-0 opacity-25" aria-hidden="true" />

          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
            <span className="rounded-full border border-white/15 bg-black/20 px-3 py-1 text-[0.66rem] font-bold text-white/80 backdrop-blur">
              {locale === "ar" ? "رحلة الشحن" : locale === "fr" ? "PARCOURS D’EXPÉDITION" : "SHIPPING JOURNEY"}
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-gold/15 text-gold backdrop-blur">
              <Icon name={step.icon} className="h-5 w-5" />
            </span>
          </div>

          <div key={step.id} className="animate-fade-up absolute inset-x-0 bottom-0 p-5 sm:p-7">
            <span className="font-latin text-[0.7rem] font-semibold tracking-[0.2em] text-gold">
              {locale === "ar" ? "المرحلة" : locale === "fr" ? "ÉTAPE" : "STAGE"} {String(active + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-2 text-[1.45rem] font-extrabold text-white sm:text-[1.8rem]">{t(step.title, locale)}</h3>
            <p className="mt-2 line-clamp-3 max-w-lg text-[0.86rem] leading-[1.9] text-white/65">{t(step.text, locale)}</p>
            <div className="mt-4 flex items-center gap-2">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-gold to-[#e8d29a] transition-all duration-500"
                  style={{ width: `${((active + 1) / steps.length) * 100}%` }}
                />
              </div>
              <span className="font-latin text-[0.68rem] text-white/45">
                {String(active + 1).padStart(2, "0")}/{String(steps.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
