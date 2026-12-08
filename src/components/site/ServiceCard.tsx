import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Locale, Service } from "@/lib/types";
import { dictionary, localePath } from "@/lib/i18n";
import { t } from "@/lib/utils";
import { Icon } from "@/components/Icon";

export function ServiceCard({
  service,
  locale,
  index,
}: {
  service: Service;
  locale: Locale;
  index: number;
}) {
  const dict = dictionary[locale];
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  const href =
    service.slug === "air-freight"
      ? localePath(locale, "/air-freight")
      : `${localePath(locale, "/services")}#${service.slug}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/8 bg-white shadow-[0_20px_55px_-42px_rgba(5,4,4,0.5)] transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/20 hover:shadow-[0_34px_70px_-42px_rgba(5,4,4,0.55)]">
      <Link
        href={href}
        className="relative block aspect-[16/10] overflow-hidden bg-navy/10"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={service.image}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050404]/55 via-transparent to-transparent" />
        <span className="absolute bottom-3 start-3 rounded-full bg-white/92 px-2.5 py-1 text-[0.65rem] font-bold text-navy backdrop-blur">
          {locale === "ar" ? "خدمة" : "Service"} {String(index + 1).padStart(2, "0")}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/[0.07] text-brand">
            <Icon name={service.icon} className="h-5 w-5" strokeWidth={1.7} />
          </span>
          <h3 className="pt-1 text-[1rem] font-bold leading-snug text-navy">
            {t(service.title, locale)}
          </h3>
        </div>
        <p className="mt-3 flex-1 text-[0.86rem] leading-[1.85] text-muted">{t(service.short, locale)}</p>
        <Link
          href={href}
          className="mt-5 inline-flex items-center gap-1.5 text-[0.82rem] font-bold text-brand transition-colors hover:text-navy"
        >
          {dict.common.viewDetails}
          <Arrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
