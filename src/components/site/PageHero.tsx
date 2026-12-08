import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { Locale } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Breadcrumbs } from "./Breadcrumbs";

export function PageHero({
  locale,
  image,
  eyebrow,
  title,
  text,
  breadcrumb,
  children,
  align = "start",
  compact = false,
}: {
  locale: Locale;
  image: string;
  eyebrow: string;
  title: string;
  text?: string;
  breadcrumb: string;
  children?: ReactNode;
  align?: "start" | "center";
  compact?: boolean;
}) {
  return (
    <section className="bg-paper px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#050404] text-white sm:rounded-[2.5rem]">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050404]/92 via-[#050404]/70 to-[#050404]/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050404]/85 via-[#050404]/30 to-transparent rtl:bg-gradient-to-l" />
        <div className="pattern-grid absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="pointer-events-none absolute -end-24 top-10 h-72 w-72 rounded-full border border-gold/15" aria-hidden="true" />
        <div className="pointer-events-none absolute -end-10 top-24 h-48 w-48 rounded-full border border-white/10" aria-hidden="true" />
        <svg
          viewBox="0 0 600 300"
          className="pointer-events-none absolute end-0 top-1/2 hidden h-[70%] w-[42%] -translate-y-1/2 opacity-30 lg:block"
          fill="none"
          aria-hidden="true"
        >
          <path d="M20 240C120 130 250 90 580 60" stroke="#FDCA05" strokeWidth="1" strokeDasharray="4 7" />
          <circle cx="20" cy="240" r="4" fill="#FDCA05" />
          <circle cx="580" cy="60" r="4" fill="#FDCA05" />
          <path d="M40 280C160 200 300 170 590 150" stroke="#0D7821" strokeWidth="0.8" opacity="0.5" />
        </svg>

        <div
          className={cn(
            "container-page relative flex flex-col justify-center pt-8 pb-16 sm:pt-10 sm:pb-20",
            compact ? "min-h-[340px]" : "min-h-[440px] sm:min-h-[500px]",
            align === "center" && "items-center text-center"
          )}
        >
          <div className="mb-8 w-full" data-reveal>
            <Breadcrumbs locale={locale} items={[{ label: breadcrumb }]} />
          </div>

          <div className={cn("max-w-3xl", align === "center" && "mx-auto")}>
            <span className="eyebrow" data-reveal>
              {eyebrow}
            </span>
            <h1
              className="mt-4 text-[2.15rem] font-extrabold leading-[1.22] text-white sm:text-[2.9rem] lg:text-[3.5rem]"
              data-reveal
              style={{ "--reveal-delay": "90ms" } as CSSProperties}
            >
              {title}
            </h1>
            {text && (
              <p
                className="mt-5 max-w-2xl text-[0.98rem] leading-[1.95] text-white/65 sm:text-[1.05rem]"
                data-reveal
                style={{ "--reveal-delay": "170ms" } as CSSProperties}
              >
                {text}
              </p>
            )}
            {children && (
              <div
                className={cn("mt-7 flex flex-wrap gap-3", align === "center" && "justify-center")}
                data-reveal
                style={{ "--reveal-delay": "240ms" } as CSSProperties}
              >
                {children}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
