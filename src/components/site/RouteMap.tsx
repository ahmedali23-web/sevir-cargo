import { Anchor, ArrowUpRight, Ship } from "lucide-react";
import type { Locale } from "@/lib/types";
import { cn } from "@/lib/utils";

export function RouteMap({
  locale,
  from,
  to,
  note,
  title,
  text,
}: {
  locale: Locale;
  from: string;
  to: string;
  note: string;
  title: string;
  text: string;
}) {
  return (
    <div className={cn("relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#050404]/72 p-5 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-6")}>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/8 via-transparent to-brand/10" />
      <div className="pointer-events-none absolute -end-10 -top-12 h-36 w-36 rounded-full bg-gold/10 blur-2xl" />

      <div className="relative flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-gold/25 bg-gold/10 text-gold">
            <Ship className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-gold/80">
              {locale === "ar" ? "مسار الشحن" : locale === "fr" ? "ROUTE MARITIME" : "SHIPPING ROUTE"}
            </p>
            <p className="text-[0.78rem] font-semibold text-white/85">
              {locale === "ar" ? "من الصين إلى موريتانيا" : locale === "fr" ? "De la Chine vers la Mauritanie" : "China to Mauritania"}
            </p>
          </div>
        </div>
        <span className="rounded-full border border-white/12 bg-white/5 px-2.5 py-1 text-[0.64rem] font-bold text-white/65">
          {locale === "ar" ? "45 يوماً" : locale === "fr" ? "45 JOURS" : "45 DAYS"}
        </span>
      </div>

      <div className="relative mt-3">
        <svg viewBox="0 0 420 210" className="h-auto w-full" role="img" aria-label={`${from} → ${to}`}>
          <defs>
            <linearGradient id="route-line" x1="330" y1="60" x2="80" y2="160" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDCA05" />
              <stop offset="1" stopColor="#0D7821" stopOpacity="0.65" />
            </linearGradient>
            <radialGradient id="route-glow">
              <stop stopColor="#FDCA05" stopOpacity="0.35" />
              <stop offset="1" stopColor="#FDCA05" stopOpacity="0" />
            </radialGradient>
          </defs>

          {Array.from({ length: 9 }).map((_, index) => (
            <line
              key={`h-${index}`}
              x1="12"
              x2="408"
              y1={18 + index * 22}
              y2={18 + index * 22}
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
            />
          ))}
          {Array.from({ length: 17 }).map((_, index) => (
            <line
              key={`v-${index}`}
              x1={12 + index * 24}
              x2={12 + index * 24}
              y1="12"
              y2="198"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
            />
          ))}

          <path d="M20 160c40-8 52 2 86-8s52-30 92-40 66-4 118-34 58-28 88-34" stroke="rgba(253,202,5,0.16)" strokeWidth="1" fill="none" strokeDasharray="2 6" />
          <path d="M48 188c58-12 78-24 118-52s100-36 196-58" stroke="rgba(127,211,247,0.12)" strokeWidth="1" fill="none" />

          <circle cx="330" cy="62" r="28" fill="url(#route-glow)" />
          <path
            id="route-path"
            d="M334 62C310 96 236 104 190 118s-92 26-112 46"
            stroke="url(#route-line)"
            strokeWidth="1.6"
            strokeDasharray="4 6"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="334" cy="62" r="5" fill="#FDCA05" />
          <circle cx="334" cy="62" r="9" fill="none" stroke="#FDCA05" strokeOpacity="0.4" />
          <circle cx="78" cy="164" r="5" fill="#0D7821" />
          <circle cx="78" cy="164" r="10" fill="none" stroke="#0D7821" strokeOpacity="0.35" />

          <g fill="#fff">
            <g transform="translate(334,62)">
              <circle r="2.4" fill="#fff" />
            </g>
            <g transform="translate(78,164)">
              <circle r="2.4" fill="#fff" />
            </g>
          </g>

          <text x="334" y="42" textAnchor="middle" fill="rgba(255,255,255,0.9)" fontSize="11" fontWeight="700" fontFamily="Cairo Variable, sans-serif">
            {from}
          </text>
          <text x="78" y="188" textAnchor="middle" fill="rgba(255,255,255,0.9)" fontSize="11" fontWeight="700" fontFamily="Cairo Variable, sans-serif">
            {to}
          </text>

          <g>
            <circle r="4" fill="#FDCA05">
              <animateMotion dur="9s" repeatCount="indefinite" rotate="auto">
                <mpath href="#route-path" />
              </animateMotion>
            </circle>
            <g>
              <animateMotion dur="9s" repeatCount="indefinite" rotate="auto">
                <mpath href="#route-path" />
              </animateMotion>
              <path d="M-7 2h14l-2.6 4h-8.8L-7 2Z" fill="#F6F9FC" opacity="0.95" />
              <path d="M-3.4 -1h6.8v2.6h-6.8z" fill="#FDCA05" />
            </g>
          </g>
        </svg>

        <div className="pointer-events-none absolute inset-x-2 bottom-1 flex items-center justify-between text-[0.6rem] text-white/30">
          <span className="font-latin tracking-[0.16em]">SEVIR CARGO</span>
          <span className="font-latin tracking-[0.16em]">{locale === "fr" ? "FRET MARITIME" : "SEA FREIGHT"}</span>
        </div>
      </div>

      <div className="relative mt-4 border-t border-white/10 pt-4">
        <p className="text-[0.9rem] font-bold text-white">{title}</p>
        <p className="mt-1 text-[0.78rem] leading-relaxed text-white/50">{text}</p>
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-semibold text-gold">
            <Anchor className="h-3.5 w-3.5" />
            {note}
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white/50">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
}
