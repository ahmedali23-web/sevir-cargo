"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronLeft,
  Mail,
  Menu,
  Phone,
  X,
  MessageCircle,
} from "lucide-react";
import { Logo } from "./Logo";
import { dictionary, NAV_ITEMS, navLabel, pathForLocale, ROUTES, localePath, type RouteKey } from "@/lib/i18n";
import type { Locale, Localized } from "@/lib/types";
import { cn, t, telHref, whatsappHref } from "@/lib/utils";

const LANGUAGE_OPTIONS: { code: Locale; label: string }[] = [
  { code: "ar", label: "عربي" },
  { code: "en", label: "EN" },
  { code: "fr", label: "FR" },
];

interface HeaderProps {
  locale: Locale;
  brandName: string;
  tagline: string;
  logoUrl: string;
  phone: string;
  email: string;
  whatsapp: string;
  announcement: { enabled: boolean; text: Localized; link: string } | null;
}

export function Header({
  locale,
  brandName,
  tagline,
  logoUrl,
  phone,
  email,
  whatsapp,
  announcement,
}: HeaderProps) {
  const pathname = usePathname();
  const dict = dictionary[locale];
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      const timer = window.setTimeout(() => closeRef.current?.focus(), 80);
      return () => window.clearTimeout(timer);
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const onKeyDown = useCallback((event: KeyboardEvent) => {
    if (event.key === "Escape") setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onKeyDown]);

  const isActive = (key: RouteKey) => {
    const target = localePath(locale, ROUTES[key]);
    if (key === "home") return pathname === localePath(locale, "/");
    return pathname === target || pathname.startsWith(`${target}/`);
  };

  const announcementText = announcement?.enabled ? t(announcement.text, locale) : "";

  const renderLanguageSwitch = (className?: string) => (
    <div
      className={cn("items-center gap-0.5 rounded-full border border-black/15 p-0.5", className)}
      role="group"
      aria-label={dict.common.language}
    >
      {LANGUAGE_OPTIONS.map((option) => (
        <Link
          key={option.code}
          href={pathForLocale(option.code, pathname)}
          aria-current={option.code === locale ? "true" : undefined}
          className={cn(
            "rounded-full px-2.5 py-1 text-center text-[0.72rem] font-bold transition",
            option.code === locale
              ? "bg-[#050404] text-white"
              : "text-black/50 hover:text-black"
          )}
        >
          <span className="font-latin">{option.label}</span>
        </Link>
      ))}
    </div>
  );

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-navy focus:shadow-xl"
      >
        {dict.common.skip}
      </a>

      {announcement?.enabled && announcementText && (
        <div className="relative z-50 border-b border-gold/20 bg-gradient-to-r from-[#FDCA05] via-gold to-[#FDCA05] text-[#17263a]">
          <div className="container-page flex min-h-9 items-center justify-center gap-3 py-1.5 text-center text-[0.78rem] font-semibold sm:text-[0.82rem]">
            <span>{announcementText}</span>
            {announcement.link && (
              <Link href={announcement.link} className="underline underline-offset-4">
                {dict.common.readMore}
              </Link>
            )}
          </div>
        </div>
      )}

      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-all duration-300",
          scrolled
            ? "border-black/10 bg-white/95 shadow-[0_18px_50px_-30px_rgba(0,0,0,0.35)] backdrop-blur-xl"
            : "border-black/[0.08] bg-white/95 backdrop-blur-lg"
        )}
      >
      <div className="container-page flex min-h-[84px] items-center justify-between gap-4 py-2.5 sm:min-h-[100px] sm:py-3">
          <Logo
            locale={locale}
            brandName={brandName}
            logoUrl={logoUrl}
            variant="light"
            href={localePath(locale, "/")}
          />

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label={locale === "ar" ? "التنقل الرئيسي" : locale === "fr" ? "Navigation principale" : "Main navigation"}>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                href={localePath(locale, ROUTES[item.key])}
                className={cn(
                  "rounded-lg px-3 py-2 text-[0.86rem] font-semibold transition-colors",
                  isActive(item.key)
                    ? "bg-black/[0.06] text-navy"
                    : "text-navy/60 hover:bg-black/[0.04] hover:text-navy"
                )}
              >
                {navLabel(item, locale)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {renderLanguageSwitch("hidden sm:flex")}
            {whatsapp && (
              <a
                href={whatsappHref(whatsapp, dict.whatsapp.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden h-10 w-10 items-center justify-center rounded-full border border-black/15 text-black/60 transition hover:border-[#0D7821]/50 hover:text-[#0D7821] sm:flex"
                aria-label={dict.whatsapp.label}
              >
                <MessageCircle className="h-[18px] w-[18px]" />
              </a>
            )}
            <Link href={localePath(locale, "/contact")} className="btn btn-gold btn-sm hidden sm:inline-flex">
              {dict.common.inquire}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-black/15 bg-black/[0.04] text-navy transition hover:bg-black/[0.08] xl:hidden"
              aria-label={dict.common.menu}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-[90] bg-[#020b15]/70 backdrop-blur-sm transition-opacity duration-300 xl:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <div
        id="mobile-menu"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={dict.common.menu}
        className={cn(
          "fixed inset-y-0 start-0 z-[100] flex w-[88%] max-w-[380px] -translate-x-full flex-col bg-[#050404] text-white shadow-2xl transition-transform duration-400 ease-out rtl:translate-x-full xl:hidden",
          open && "translate-x-0 rtl:translate-x-0"
        )}
      >
        <div className="relative flex items-center justify-between border-b border-white/10 px-5 py-4">
          <Logo
            locale={locale}
            brandName={brandName}
            logoUrl={logoUrl}
            variant="light"
            compact
            href={localePath(locale, "/")}
          />
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:bg-white/10"
            aria-label={dict.common.closeMenu}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="relative flex-1 overflow-y-auto px-4 py-5" aria-label={locale === "ar" ? "قائمة الجوال" : locale === "fr" ? "Menu mobile" : "Mobile navigation"}>
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.key}>
                <Link
                  href={localePath(locale, ROUTES[item.key])}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "group flex items-center justify-between rounded-xl px-3.5 py-3 transition-colors",
                    isActive(item.key) ? "bg-white/10 text-white" : "text-white/72 hover:bg-white/6 hover:text-white"
                  )}
                >
                  <span className="text-[0.98rem] font-semibold">
                    {navLabel(item, locale)}
                  </span>
                  <ChevronLeft className="h-4 w-4 text-white/35 transition group-hover:text-gold rtl:rotate-0 ltr:rotate-180" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-[0.8rem] leading-relaxed text-white/60">{tagline}</p>
            <div className="mt-3 flex flex-col gap-2">
              {phone && (
                <a href={telHref(phone)} className="flex items-center gap-2 text-sm font-semibold text-white" dir="ltr">
                  <Phone className="h-4 w-4 text-gold" />
                  <span className="num">{phone}</span>
                </a>
              )}
              {email && (
                <a href={`mailto:${email}`} className="flex items-center gap-2 text-sm font-semibold text-white" dir="ltr">
                  <Mail className="h-4 w-4 text-gold" />
                  {email}
                </a>
              )}
              {!phone && !email && (
                <Link href={localePath(locale, "/contact")} onClick={() => setOpen(false)} className="flex items-center gap-2 text-sm font-semibold text-white">
                  <MessageCircle className="h-4 w-4 text-gold" />
                  {dict.common.inquire}
                </Link>
              )}
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <div
              className="flex flex-1 items-center gap-1 rounded-xl border border-white/15 p-1"
              role="group"
              aria-label={dict.common.language}
            >
              {LANGUAGE_OPTIONS.map((option) => (
                <Link
                  key={option.code}
                  href={pathForLocale(option.code, pathname)}
                  onClick={() => setOpen(false)}
                  aria-current={option.code === locale ? "true" : undefined}
                  className={cn(
                    "flex-1 rounded-lg py-2 text-center text-sm font-bold transition",
                    option.code === locale
                      ? "bg-white/12 text-white"
                      : "text-white/60 hover:text-white"
                  )}
                >
                  <span className="font-latin">{option.label}</span>
                </Link>
              ))}
            </div>
            {whatsapp && (
              <a
                href={whatsappHref(whatsapp, dict.whatsapp.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#25D366]/30 bg-[#25D366]/10 text-[#5fe693]"
                aria-label={dict.whatsapp.label}
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            )}
          </div>
        </nav>

        <div className="relative border-t border-white/10 p-4">
          <Link
            href={localePath(locale, "/contact")}
            onClick={() => setOpen(false)}
            className="btn btn-gold w-full"
          >
            {dict.common.inquire}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </>
  );
}

