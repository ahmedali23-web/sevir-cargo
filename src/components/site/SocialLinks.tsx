import type { SiteSettings } from "@/lib/types";

const icons = {
  facebook: (
    <path d="M14 8.5h2.2V5.1c-.4-.05-1.7-.16-3.2-.16-3.2 0-5.3 1.9-5.3 5.4v2.5H4.5v3.8h3.2V26h4.2V16.8h3.3l.5-3.8h-3.8V10.7c0-1.1.3-2.2 2.1-2.2Z" />
  ),
  instagram: (
    <>
      <rect x="4" y="4" width="20" height="20" rx="5.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.7" r="1.15" />
    </>
  ),
  tiktok: (
    <path d="M16.2 3h-3.1v12.2a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.3a6 6 0 1 0 5.1 5.9V8.9a7.1 7.1 0 0 0 4.1 1.3V7.1a4.2 4.2 0 0 1-4.1-4.1Z" />
  ),
  snapchat: (
    <path d="M12 3.3c2.8 0 4.7 2.1 4.7 4.9 0 .6-.1 1.3-.1 1.9.3.2.6.2 1 .2.6-.1 1.2.1 1.2.6 0 .7-1.2 1-1.9 1.3-.4.2-.5.4-.4.8.4 1.3 1.4 2.4 2.7 2.8.5.2.4.6.1.8-.5.4-1.4.6-1.7.8-.2.1-.2.4-.3.7-.1.4-.3.5-.7.4-.5-.1-1-.2-1.6-.1-.6.1-1.1.5-1.6.8-.4.3-.8.6-1.4.6s-1-.3-1.4-.6c-.5-.3-1-.7-1.6-.8-.5-.1-1 0-1.6.1-.4.1-.6 0-.7-.4-.1-.3-.1-.6-.3-.7-.3-.2-1.2-.4-1.7-.8-.3-.2-.4-.6.1-.8 1.3-.4 2.3-1.5 2.7-2.8.1-.4 0-.6-.4-.8-.7-.3-1.9-.6-1.9-1.3 0-.5.6-.7 1.2-.6.4 0 .7 0 1-.2 0-.6-.1-1.3-.1-1.9 0-2.8 1.9-4.9 4.7-4.9Z" />
  ),
  linkedin: (
    <path d="M5.4 8.9h3.7V22H5.4V8.9Zm1.85-5.7a2.15 2.15 0 1 1 0 4.3 2.15 2.15 0 0 1 0-4.3ZM11 8.9h3.5v1.8h.05c.5-.95 1.7-1.95 3.5-1.95 3.75 0 4.45 2.45 4.45 5.65V22h-3.7v-6.15c0-1.47-.03-3.36-2.05-3.36-2.05 0-2.36 1.6-2.36 3.25V22H11V8.9Z" />
  ),
  youtube: (
    <>
      <rect x="2.8" y="5.8" width="18.4" height="12.4" rx="3.6" />
      <path d="M10.3 9.3v5.4l4.7-2.7-4.7-2.7Z" fill="#050404" />
    </>
  ),
  x: (
    <path d="M4.2 4h4.1l4.3 5.8L17.7 4h1.7l-5.9 6.9L20.2 20h-4.1l-4.6-6.2L6 20H4.3l6.2-7.3L4.2 4Zm3 1.3 9.7 13.4h1.5L8.7 5.3H7.2Z" />
  ),
} as const;

export type SocialKey = keyof typeof icons;

export function SocialIcon({ network, className = "h-4 w-4" }: { network: SocialKey; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      {icons[network]}
    </svg>
  );
}

export function SocialLinks({
  social,
  className,
  label,
}: {
  social: SiteSettings["social"];
  className?: string;
  label: string;
}) {
  const entries = Object.entries(social).filter(([, value]) => Boolean(value)) as [SocialKey, string][];
  if (!entries.length) return null;

  const names: Record<SocialKey, string> = {
    facebook: "Facebook",
    instagram: "Instagram",
    tiktok: "TikTok",
    snapchat: "Snapchat",
    linkedin: "LinkedIn",
    youtube: "YouTube",
    x: "X",
  };

  return (
    <div className={className} aria-label={label}>
      {entries.map(([key, href]) => (
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={names[key]}
          title={names[key]}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white/65 transition hover:border-gold/40 hover:bg-gold/10 hover:text-gold"
        >
          <SocialIcon network={key} />
        </a>
      ))}
    </div>
  );
}
