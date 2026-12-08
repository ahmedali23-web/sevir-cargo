import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Locale, SiteSettings } from "@/lib/types";
import { dictionary } from "@/lib/i18n";
import { telHref, whatsappHref } from "@/lib/utils";

export function ContactChannels({
  locale,
  settings,
  compact = false,
  variant = "light",
}: {
  locale: Locale;
  settings: SiteSettings;
  compact?: boolean;
  variant?: "light" | "dark";
}) {
  const dict = dictionary[locale];
  const contact = settings.contact;
  const dark = variant === "dark";

  const rows = [
    contact.phone && {
      icon: Phone,
      label: dict.contact.phone,
      value: contact.phone,
      href: telHref(contact.phone),
      ltr: true,
    },
    contact.phoneAlt && {
      icon: Phone,
      label: dict.contact.phone,
      value: contact.phoneAlt,
      href: telHref(contact.phoneAlt),
      ltr: true,
    },
    contact.whatsapp && {
      icon: MessageCircle,
      label: dict.contact.whatsapp,
      value: contact.whatsapp,
      href: whatsappHref(contact.whatsapp, dict.whatsapp.message),
      ltr: true,
      external: true,
    },
    contact.email && {
      icon: Mail,
      label: dict.contact.email,
      value: contact.email,
      href: `mailto:${contact.email}`,
      ltr: true,
    },
    contact.address[locale] && {
      icon: MapPin,
      label: dict.contact.address,
      value: contact.address[locale],
      ltr: false,
    },
    contact.hours[locale] && {
      icon: Clock,
      label: dict.contact.hours,
      value: contact.hours[locale],
      ltr: false,
    },
  ].filter(Boolean) as {
    icon: typeof Phone;
    label: string;
    value: string;
    href?: string;
    ltr?: boolean;
    external?: boolean;
  }[];

  if (!rows.length) {
    return (
      <div className={`rounded-2xl border border-dashed p-6 ${dark ? "border-white/20 bg-white/5" : "border-navy/15 bg-paper"}`}>
        <p className={`text-[0.9rem] leading-relaxed ${dark ? "text-white/60" : "text-ink-soft"}`}>{dict.contact.noChannels}</p>
      </div>
    );
  }

  return (
    <ul className={compact ? "space-y-3" : "space-y-3.5"}>
      {rows.map((row, index) => {
        const Icon = row.icon;
        const content = (
          <>
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${dark ? "bg-gold/12 text-gold" : "bg-brand/[0.07] text-brand"}`}>
              <Icon className="h-5 w-5" strokeWidth={1.7} />
            </span>
            <span className="min-w-0">
              <span className={`block text-[0.7rem] font-semibold uppercase tracking-[0.12em] ${dark ? "text-white/45" : "text-muted"}`}>
                {row.label}
              </span>
              <span
                className={`mt-0.5 block break-words text-[0.92rem] font-bold ${dark ? "text-white" : "text-navy"}`}
                dir={row.ltr ? "ltr" : undefined}
                style={row.ltr ? { textAlign: "start" } : undefined}
              >
                {row.value}
              </span>
            </span>
          </>
        );
        return (
          <li key={`${row.label}-${index}`}>
            {row.href ? (
              <a
                href={row.href}
                target={row.external ? "_blank" : undefined}
                rel={row.external ? "noopener noreferrer" : undefined}
                className={`flex items-center gap-3.5 rounded-xl border border-transparent p-1.5 transition ${dark ? "hover:border-white/10 hover:bg-white/5" : "hover:border-navy/8 hover:bg-paper"}`}
              >
                {content}
              </a>
            ) : (
              <div className="flex items-center gap-3.5 p-1.5">{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
