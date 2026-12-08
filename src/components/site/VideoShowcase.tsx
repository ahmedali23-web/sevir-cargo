"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import type { Locale } from "@/lib/types";
import { dictionary } from "@/lib/i18n";

export function VideoShowcase({
  locale,
  eyebrow,
  title,
  text,
  poster,
  videoUrl,
  caption,
}: {
  locale: Locale;
  eyebrow: string;
  title: string;
  text: string;
  poster: string;
  videoUrl: string;
  caption: string;
}) {
  const dict = dictionary[locale];
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <section id="official-video" className="section relative overflow-hidden bg-white text-navy">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -start-20 top-10 h-72 w-72 rounded-full bg-brand/[0.06] blur-[110px]" />
        <div className="absolute -end-16 bottom-0 h-64 w-64 rounded-full bg-gold/[0.08] blur-[90px]" />
      </div>
      <div className="container-page relative">
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <span className="eyebrow" data-reveal>
              {eyebrow}
            </span>
            <h2
              className="mt-4 text-[1.9rem] font-extrabold leading-[1.3] text-navy sm:text-[2.4rem]"
              data-reveal
              style={{ ["--reveal-delay" as string]: "80ms" }}
            >
              {title}
            </h2>
            <p
              className="mt-4 text-[0.95rem] leading-[1.95] text-ink-soft"
              data-reveal
              style={{ ["--reveal-delay" as string]: "150ms" }}
            >
              {text}
            </p>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="btn btn-gold mt-7"
              data-reveal
              style={{ ["--reveal-delay" as string]: "220ms" }}
            >
              <Play className="h-4 w-4 fill-current" />
              {dict.common.watchFilm}
            </button>
            <p className="mt-4 flex items-center gap-2 text-[0.74rem] text-muted">
              {caption}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            data-reveal="zoom"
            className="group relative aspect-video w-full overflow-hidden rounded-2xl border border-black/10 bg-black shadow-[0_40px_100px_-40px_rgba(0,0,0,0.45)]"
            aria-label={dict.video.play}
          >
            <Image
              src={poster}
              alt={caption}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover opacity-85 transition duration-700 group-hover:scale-[1.03] group-hover:opacity-100"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-[#050404]/70 via-transparent to-[#050404]/20" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="relative flex h-20 w-20 items-center justify-center rounded-full border border-white/35 bg-white/15 text-white backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:border-gold/70 group-hover:bg-gold/90 group-hover:text-[#050404]">
                <span className="absolute inset-0 animate-ping rounded-full border border-white/30" />
                <Play className="ms-1 h-7 w-7 fill-current" />
              </span>
            </span>
            <span className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
              <span className="rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[0.68rem] font-bold text-white/80 backdrop-blur">
                {caption}
              </span>
              <span className="font-latin text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-white/55">
                SEVIR CARGO · FILM
              </span>
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[130] flex items-center justify-center bg-[#020b15]/95 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={dict.video.play}
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            className="absolute end-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white/85 transition hover:border-gold/60 hover:text-gold"
            aria-label={dict.video.close}
          >
            <X className="h-5 w-5" />
          </button>
          <video
            src={videoUrl}
            poster={poster}
            controls
            autoPlay
            playsInline
            className="max-h-[86vh] w-full max-w-5xl rounded-xl bg-black shadow-2xl"
          >
            {dict.video.unsupported}
          </video>
        </div>
      )}
    </section>
  );
}
