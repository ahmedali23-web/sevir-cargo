"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { FaqItem, Locale } from "@/lib/types";
import { t } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function FaqAccordion({ items, locale }: { items: FaqItem[]; locale: Locale }) {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);

  if (!items.length) return null;

  return (
    <div className="divide-y divide-navy/8 overflow-hidden rounded-2xl border border-navy/8 bg-white shadow-[0_24px_60px_-46px_rgba(5,4,4,0.45)]">
      {items.map((item, index) => {
        const expanded = open === item.id;
        return (
          <div key={item.id} data-reveal style={{ ["--reveal-delay" as string]: `${index * 50}ms` }}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(expanded ? null : item.id)}
                aria-expanded={expanded}
                aria-controls={`faq-panel-${item.id}`}
                className="flex w-full items-start justify-between gap-4 px-5 py-5 text-start transition-colors hover:bg-paper/70 sm:px-6"
              >
                <span className="flex items-start gap-3.5">
                  <span className="font-latin mt-0.5 text-[0.72rem] font-bold tracking-widest text-gold/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[0.94rem] font-bold leading-relaxed text-navy sm:text-[1rem]">
                    {t(item.question, locale)}
                  </span>
                </span>
                <span
                  className={cn(
                    "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                    expanded
                      ? "border-gold bg-gold text-[#050404]"
                      : "border-navy/15 bg-white text-muted"
                  )}
                >
                  {expanded ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                </span>
              </button>
            </h3>
            <div
              id={`faq-panel-${item.id}`}
              role="region"
              hidden={!expanded}
              className="px-5 pb-5 sm:px-6"
            >
              <div className="ms-0 border-s-2 border-gold/30 ps-4 text-[0.9rem] leading-[1.95] text-ink-soft sm:ms-[2.15rem]">
                {t(item.answer, locale)}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
