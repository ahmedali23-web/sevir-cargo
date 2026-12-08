import type { CSSProperties } from "react";
import type { Feature, Locale } from "@/lib/types";
import { t } from "@/lib/utils";
import { Icon } from "@/components/Icon";

export function FeatureCard({
  feature,
  locale,
  index,
  tone = "light",
}: {
  feature: Feature;
  locale: Locale;
  index: number;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <article
      className={`group relative h-full overflow-hidden rounded-2xl border p-6 transition-all duration-400 sm:p-7 ${
        dark
          ? "border-white/10 bg-white/[0.045] hover:border-gold/35 hover:bg-white/[0.07]"
          : "border-navy/8 bg-white shadow-[0_20px_50px_-38px_rgba(5,4,4,0.45)] hover:-translate-y-1.5 hover:border-brand/20 hover:shadow-[0_30px_60px_-38px_rgba(5,4,4,0.5)]"
      }`}
      data-reveal
      style={{ "--reveal-delay": `${(index % 3) * 90}ms` } as CSSProperties}
    >
      <span
        className={`pointer-events-none absolute -end-6 -top-8 font-latin text-[4.6rem] font-semibold leading-none opacity-[0.045] ${
          dark ? "text-white" : "text-navy"
        }`}
        aria-hidden="true"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <span
        className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border transition-all duration-400 group-hover:scale-105 ${
          dark
            ? "border-gold/20 bg-gold/10 text-gold"
            : "border-brand/10 bg-brand/[0.06] text-brand group-hover:border-brand/20 group-hover:bg-brand/10"
        }`}
      >
        <Icon name={feature.icon} className="h-5.5 w-5.5" strokeWidth={1.6} />
      </span>
      <h3 className={`mt-5 text-[1.02rem] font-bold leading-snug sm:text-[1.08rem] ${dark ? "text-white" : "text-navy"}`}>
        {t(feature.title, locale)}
      </h3>
      <p className={`mt-2.5 text-[0.87rem] leading-[1.85] ${dark ? "text-white/50" : "text-muted"}`}>
        {t(feature.text, locale)}
      </p>
      <span
        className={`absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-gold to-gold/0 transition-transform duration-400 group-hover:scale-x-100 rtl:origin-right`}
        aria-hidden="true"
      />
    </article>
  );
}
