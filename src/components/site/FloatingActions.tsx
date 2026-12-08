"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { useState } from "react";
import { cn, whatsappHref } from "@/lib/utils";

export function FloatingWhatsApp({
  phone,
  label,
  message,
}: {
  phone: string;
  label: string;
  message: string;
}) {
  const [hovered, setHovered] = useState(false);
  if (!phone) return null;

  return (
    <a
      href={whatsappHref(phone, message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="group fixed bottom-5 end-5 z-40 flex items-center gap-0 overflow-hidden rounded-full bg-[#1faa59] p-3.5 text-white shadow-[0_18px_40px_-16px_rgba(0,90,40,0.65)] transition-all duration-300 hover:bg-[#189a50] sm:bottom-7 sm:end-7"
    >
      <MessageCircle className="h-6 w-6 shrink-0" />
      <span
        className={cn(
          "max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold transition-all duration-300",
          hovered && "max-w-[200px] ps-2 pe-1"
        )}
      >
        {label}
      </span>
    </a>
  );
}

export function InquiryPill({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="fixed bottom-5 start-5 z-40 inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white/95 px-4 py-3 text-[0.8rem] font-bold text-navy shadow-xl backdrop-blur transition hover:border-brand/30 hover:text-brand sm:hidden"
    >
      <span className="h-2 w-2 rounded-full bg-gold" />
      {label}
    </Link>
  );
}
