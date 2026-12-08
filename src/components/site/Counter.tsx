"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/types";
import { digits } from "@/lib/utils";

export function Counter({ value, locale, duration = 1500 }: { value: string; locale: Locale; duration?: number }) {
  const numeric = Number.parseInt(value.replace(/[^\d]/g, ""), 10);
  const hasNumber = Number.isFinite(numeric) && /\d/.test(value);
  const [display, setDisplay] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    setDisplay(value);
    if (!hasNumber) return;

    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = numeric;
    const prefix = value.slice(0, value.search(/\d/));
    const suffix = value.slice(value.search(/\d/) + String(target).length);

    const run = () => {
      started.current = true;
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        setDisplay(`${prefix}${digits(String(current), locale)}${suffix}`);
        if (progress < 1) requestAnimationFrame(tick);
        else setDisplay(value);
      };
      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started.current) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [value, numeric, hasNumber, locale, duration]);

  return (
    <span ref={ref} className="num" suppressHydrationWarning>
      {display}
    </span>
  );
}
