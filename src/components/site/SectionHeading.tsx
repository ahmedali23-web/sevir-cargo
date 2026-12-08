import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "start",
  tone = "dark",
  className,
  children,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "start" | "center";
  tone?: "dark" | "light";
  className?: string;
  children?: ReactNode;
}) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "max-w-2xl",
        centered && "mx-auto max-w-3xl text-center",
        className
      )}
    >
      {eyebrow && (
        <span className={cn("eyebrow", centered && "eyebrow-center justify-center")} data-reveal>
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "mt-4 text-[1.85rem] font-extrabold leading-[1.3] sm:text-[2.25rem] lg:text-[2.6rem]",
          tone === "light" ? "text-white" : "text-navy"
        )}
        data-reveal
        style={{ "--reveal-delay": "80ms" } as CSSProperties}
      >
        {title}
      </h2>
      {text && (
        <p
          className={cn(
            "mt-4 text-[0.96rem] leading-[1.95] sm:text-[1.02rem]",
            tone === "light" ? "text-white/60" : "text-ink-soft"
          )}
          data-reveal
          style={{ "--reveal-delay": "150ms" } as CSSProperties}
        >
          {text}
        </p>
      )}
      {children && (
        <div className={cn("mt-6", centered && "flex justify-center")} data-reveal style={{ "--reveal-delay": "220ms" } as CSSProperties}>
          {children}
        </div>
      )}
    </div>
  );
}
