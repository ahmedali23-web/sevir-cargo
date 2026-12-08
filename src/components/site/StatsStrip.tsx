import type { Locale, Stat } from "@/lib/types";
import { t } from "@/lib/utils";
import { Counter } from "./Counter";

export function StatsStrip({ locale, stats }: { locale: Locale; stats: Stat[] }) {
  if (!stats.length) return null;
  return (
    <div className="container-page relative z-20 -mt-8 sm:-mt-10">
      <div
        className="grid overflow-hidden rounded-2xl border border-navy/8 bg-white shadow-[0_30px_70px_-40px_rgba(5,4,4,0.5)] sm:grid-cols-3 sm:rounded-[1.6rem]"
        data-reveal="zoom"
      >
        {stats.map((stat, index) => (
          <div
            key={stat.id}
            className={`flex items-center gap-4 px-5 py-5 sm:flex-col sm:items-start sm:gap-1 sm:px-7 sm:py-7 ${
              index !== stats.length - 1 ? "border-b border-navy/8 sm:border-b-0 sm:border-e" : ""
            }`}
          >
            <div className="flex items-baseline gap-1.5 text-navy">
              <span className="text-[2.1rem] font-extrabold leading-none sm:text-[2.5rem]">
                <Counter value={stat.value} locale={locale} />
              </span>
              <span className="text-[0.84rem] font-bold text-gold">{t(stat.suffix, locale)}</span>
            </div>
            <p className="text-[0.78rem] leading-relaxed text-muted sm:mt-1.5 sm:text-[0.82rem]">
              {t(stat.label, locale)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
