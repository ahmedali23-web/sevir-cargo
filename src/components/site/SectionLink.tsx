import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/types";
import { localePath } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function SectionLink({
  locale,
  href,
  children,
  tone = "light",
  className,
}: {
  locale: Locale;
  href: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  return (
    <Link
      href={localePath(locale, href)}
      className={cn(
        "group inline-flex items-center gap-2 text-[0.85rem] font-bold transition",
        tone === "light" ? "text-brand hover:text-navy" : "text-gold hover:text-[#e8d29a]",
        className
      )}
    >
      {children}
      <span
        className={cn(
          "flex h-7 w-7 items-center justify-center rounded-full border transition group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5",
          tone === "light" ? "border-brand/20 bg-brand/5" : "border-gold/30 bg-gold/10"
        )}
      >
        <Arrow className="h-3.5 w-3.5" />
      </span>
    </Link>
  );
}
