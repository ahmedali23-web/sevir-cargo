"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, Play, X } from "lucide-react";
import type { GalleryCategory, GalleryItem, Locale } from "@/lib/types";
import { dictionary } from "@/lib/i18n";
import { cn, t } from "@/lib/utils";

const categoryOrder: GalleryCategory[] = ["office", "ports", "packing", "arrival"];

export function GalleryGrid({
  items,
  locale,
  withFilters = true,
}: {
  items: GalleryItem[];
  locale: Locale;
  withFilters?: boolean;
}) {
  const dict = dictionary[locale];
  const [category, setCategory] = useState<GalleryCategory | "all">("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const filtered = useMemo(
    () => (category === "all" ? items : items.filter((item) => item.category === category)),
    [items, category]
  );

  const active = activeIndex === null ? null : filtered[activeIndex] ?? null;

  const close = useCallback(() => setActiveIndex(null), []);
  const next = useCallback(
    () => setActiveIndex((index) => (index === null ? null : (index + 1) % filtered.length)),
    [filtered.length]
  );
  const prev = useCallback(
    () => setActiveIndex((index) => (index === null ? null : (index - 1 + filtered.length) % filtered.length)),
    [filtered.length]
  );

  useEffect(() => {
    if (activeIndex === null) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") prev();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, close, next, prev]);

  const categories = categoryOrder.filter((key) => items.some((item) => item.category === key));

  return (
    <div>
      {withFilters && categories.length > 1 && (
        <div className="mb-7 flex flex-wrap gap-2" role="tablist" aria-label={dict.gallery.title}>
          <button
            type="button"
            role="tab"
            aria-selected={category === "all"}
            onClick={() => {
              setCategory("all");
              setActiveIndex(null);
            }}
            className={cn(
              "rounded-full border px-4 py-2 text-[0.8rem] font-bold transition",
              category === "all"
                ? "border-navy bg-navy text-white"
                : "border-navy/10 bg-white text-ink-soft hover:border-brand/30 hover:text-brand"
            )}
          >
            {dict.gallery.all}
          </button>
          {categories.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={category === key}
              onClick={() => {
                setCategory(key);
                setActiveIndex(null);
              }}
              className={cn(
                "rounded-full border px-4 py-2 text-[0.8rem] font-bold transition",
                category === key
                  ? "border-navy bg-navy text-white"
                  : "border-navy/10 bg-white text-ink-soft hover:border-brand/30 hover:text-brand"
              )}
            >
              {dict.gallery[key]}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-navy/15 bg-white p-8 text-center text-sm text-muted">
          {dict.gallery.empty}
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {filtered.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              data-reveal="zoom"
              style={{ ["--reveal-delay" as string]: `${(index % 3) * 70}ms` }}
              className={cn(
                "group relative isolate overflow-hidden rounded-xl bg-navy/10 text-start sm:rounded-2xl",
                index % 5 === 0 ? "aspect-[4/5] lg:row-span-2 lg:aspect-[3/4]" : "aspect-[4/3]"
              )}
              aria-label={`${t(item.title, locale)} — ${dict.gallery.open}`}
            >
              {item.type === "image" ? (
                <Image
                  src={item.src}
                  alt={t(item.title, locale)}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <>
                  <Image
                    src={item.poster ?? item.src}
                    alt={t(item.title, locale)}
                    fill
                    sizes="(max-width: 640px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 z-[1] flex items-center justify-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md transition group-hover:scale-110 group-hover:bg-gold group-hover:text-[#050404]">
                      <Play className="ms-0.5 h-5 w-5 fill-current" />
                    </span>
                  </span>
                </>
              )}
              <span className="absolute inset-0 z-[1] bg-gradient-to-t from-[#050404]/85 via-[#050404]/10 to-transparent opacity-80 transition group-hover:opacity-95" />
              <span className="absolute inset-x-0 bottom-0 z-[2] p-3 sm:p-4">
                <span className="block text-[0.78rem] font-bold leading-snug text-white sm:text-[0.88rem]">
                  {t(item.title, locale)}
                </span>
                <span className="mt-0.5 hidden text-[0.7rem] text-white/55 sm:block">
                  {item.type === "video" ? dict.gallery.video : dict.gallery.image}
                </span>
              </span>
              <span className="absolute end-3 top-3 z-[2] flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white/80 opacity-0 backdrop-blur transition group-hover:opacity-100">
                {item.type === "video" ? <Play className="h-3.5 w-3.5" /> : <Expand className="h-3.5 w-3.5" />}
              </span>
            </button>
          ))}
        </div>
      )}

      {active && (
        <div
          className="fixed inset-0 z-[120] flex flex-col bg-[#020b15]/95 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={dict.gallery.title}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div className="flex items-center justify-between gap-3 px-4 py-3 text-white sm:px-6">
            <div className="min-w-0">
              <p className="truncate text-sm font-bold">{t(active.title, locale)}</p>
              <p className="text-[0.72rem] text-white/45">
                {dict.gallery[active.category]} · {activeIndex! + 1} {dict.common.of} {filtered.length}
              </p>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-gold/60 hover:text-gold"
              aria-label={dict.gallery.close}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-3 pb-4 sm:px-6">
            <button
              type="button"
              onClick={prev}
              className="absolute start-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white/80 backdrop-blur transition hover:border-gold/60 hover:text-gold sm:start-5"
              aria-label={dict.common.previous}
            >
              <ChevronLeft className="h-5 w-5 ltr:rotate-180" />
            </button>

            <div className="relative max-h-full w-full max-w-5xl">
              {active.type === "video" ? (
                <video
                  key={active.src}
                  src={active.src}
                  poster={active.poster}
                  controls
                  autoPlay
                  playsInline
                  className="mx-auto max-h-[76vh] w-full rounded-xl bg-black shadow-2xl"
                >
                  {dict.video.unsupported}
                </video>
              ) : (
                <div className="relative mx-auto max-h-[76vh] w-full">
                  <Image
                    src={active.src}
                    alt={t(active.title, locale)}
                    width={1600}
                    height={1200}
                    sizes="90vw"
                    className="mx-auto max-h-[76vh] w-auto rounded-xl object-contain shadow-2xl"
                  />
                </div>
              )}
              {active.caption?.[locale] && (
                <p className="mx-auto mt-3 max-w-2xl text-center text-[0.8rem] leading-relaxed text-white/55">
                  {t(active.caption, locale)}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={next}
              className="absolute end-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white/80 backdrop-blur transition hover:border-gold/60 hover:text-gold sm:end-5"
              aria-label={dict.common.next}
            >
              <ChevronRight className="h-5 w-5 ltr:rotate-180" />
            </button>
          </div>

          <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-4 sm:px-6">
            {filtered.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={t(item.title, locale)}
                className={cn(
                  "relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition sm:h-16 sm:w-24",
                  index === activeIndex ? "border-gold" : "border-transparent opacity-55 hover:opacity-100"
                )}
              >
                <Image
                  src={item.type === "video" ? item.poster ?? item.src : item.src}
                  alt=""
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
