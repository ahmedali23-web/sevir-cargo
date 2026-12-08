import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/types";

/**
 * Fallback emblem drawn from the official logo: a globe split red (left) and
 * gold (right), crossed by the sweeping "S" ribbon (red at the top, green
 * below) that stands for the shipping route.
 */
export function LogoMark({ className }: { className?: string }) {
  const ribbon =
    "M168 14 C128 2 74 14 56 48 C40 78 56 102 92 112 C128 122 162 126 168 150 C174 176 142 196 104 190 C80 186 62 192 46 206";

  return (
    <svg
      viewBox="0 0 220 220"
      className={cn("h-11 w-11", className)}
      role="img"
      aria-hidden="true"
      fill="none"
    >
      {/* Globe — gold right half, red left half */}
      <path d="M110 32 A80 80 0 0 1 110 192" stroke="#FDCA05" strokeWidth="7" strokeLinecap="round" />
      <path d="M110 192 A80 80 0 0 1 110 32" stroke="#FC0200" strokeWidth="7" strokeLinecap="round" />
      <path d="M110 32 A64 80 0 0 1 110 192" stroke="#FDCA05" strokeWidth="5" />
      <path d="M110 192 A64 80 0 0 1 110 32" stroke="#FC0200" strokeWidth="5" />
      <path d="M110 32 A38 80 0 0 1 110 192" stroke="#FDCA05" strokeWidth="6" />
      <path d="M110 192 A38 80 0 0 1 110 32" stroke="#FC0200" strokeWidth="6" />
      <path d="M41 72 H110" stroke="#FC0200" strokeWidth="6" />
      <path d="M110 72 H179" stroke="#FDCA05" strokeWidth="6" />
      <path d="M30 112 H110" stroke="#FC0200" strokeWidth="6" />
      <path d="M110 112 H190" stroke="#FDCA05" strokeWidth="6" />
      <path d="M41 152 H110" stroke="#FC0200" strokeWidth="6" />
      <path d="M110 152 H179" stroke="#FDCA05" strokeWidth="6" />

      {/* S ribbon — red sweep on top, green below, white core */}
      <path d={ribbon} stroke="#FC0200" strokeWidth="26" strokeLinecap="round" />
      <path
        d={ribbon}
        stroke="#0D7821"
        strokeWidth="26"
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray="70 30"
        strokeDashoffset={-30}
      />
      <path
        d={ribbon}
        stroke="#FFFFFF"
        strokeWidth="15"
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray="70 30"
        strokeDashoffset={-30}
      />
    </svg>
  );
}

export function Logo({
  brandName,
  tagline,
  logoUrl,
  className,
  href = "/",
}: {
  locale: Locale;
  brandName: string;
  tagline?: string;
  logoUrl?: string;
  variant?: "dark" | "light";
  className?: string;
  href?: string;
  compact?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn("group inline-flex items-center gap-3", className)}
      aria-label={tagline ? `${brandName} — ${tagline}` : brandName}
    >
      {logoUrl ? (
        <span className="flex shrink-0 items-center">
          <Image
            src={logoUrl}
            alt={brandName}
            width={1400}
            height={526}
            priority
            className="h-14 w-auto max-w-[58vw] object-contain sm:h-16 lg:h-[72px]"
          />
        </span>
      ) : (
        <LogoMark className="h-12 w-12 shrink-0 transition-transform duration-500 group-hover:rotate-[-4deg] group-hover:scale-[1.04]" />
      )}
    </Link>
  );
}
