import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/types";
import { localePath } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function CtaSection({
  locale,
  title,
  text,
  primary,
  secondary,
  image,
  primaryHref = "/contact",
  secondaryHref = "/services",
  className,
}: {
  locale: Locale;
  title: string;
  text: string;
  primary: string;
  secondary: string;
  image: string;
  primaryHref?: string;
  secondaryHref?: string;
  className?: string;
}) {
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  return (
    <section className={cn("container-page pb-16 sm:pb-20", className)}>
      <div className="relative overflow-hidden rounded-[2rem] bg-[#050404] px-6 py-12 text-white sm:px-10 sm:py-14 lg:px-14" data-reveal="zoom">
        <Image src={image} alt="" fill sizes="(max-width: 1240px) 100vw, 1240px" className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050404] via-[#050404]/88 to-[#050404]/30 rtl:bg-gradient-to-l" />
        <div className="pattern-grid absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">{locale === "ar" ? "خطوتك القادمة" : locale === "fr" ? "VOTRE PROCHAINE ÉTAPE" : "YOUR NEXT STEP"}</span>
            <h2 className="mt-4 text-[1.8rem] font-extrabold leading-[1.3] sm:text-[2.3rem]">{title}</h2>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-[1.9] text-white/58">{text}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:shrink-0">
            <Link href={localePath(locale, primaryHref)} className="btn btn-gold">
              {primary}
              <Arrow className="h-4 w-4" />
            </Link>
            <Link href={localePath(locale, secondaryHref)} className="btn btn-ghost-light">
              {secondary}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
