import Link from "next/link";
import { ChevronLeft, Home } from "lucide-react";
import type { Locale } from "@/lib/types";
import { dictionary, localePath } from "@/lib/i18n";

export function Breadcrumbs({
  locale,
  items,
  tone = "light",
}: {
  locale: Locale;
  items: { label: string; href?: string }[];
  tone?: "light" | "dark";
}) {
  const dict = dictionary[locale];
  const muted = tone === "light" ? "text-white/45" : "text-muted";
  const base = tone === "light" ? "text-white/75 hover:text-gold" : "text-ink-soft hover:text-brand";

  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[0.76rem]">
      <Link href={localePath(locale, "/")} className={`inline-flex items-center gap-1.5 transition ${base}`}>
        <Home className="h-3.5 w-3.5" />
        {dict.common.breadcrumbHome}
      </Link>
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`} className="inline-flex items-center gap-1.5">
          <ChevronLeft className={`h-3 w-3 ${muted} ltr:rotate-180`} />
          {item.href ? (
            <Link href={item.href} className={`transition ${base}`}>
              {item.label}
            </Link>
          ) : (
            <span className="text-gold">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
