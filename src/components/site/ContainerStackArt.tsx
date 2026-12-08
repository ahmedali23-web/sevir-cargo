export function ContainerStackArt({ className }: { className?: string }) {
  const Container = ({
    x,
    y,
    tone,
  }: {
    x: number;
    y: number;
    tone: "navy" | "brand" | "gold";
  }) => {
    const fills =
      tone === "gold"
        ? { top: "#D8B765", front: "#B58E3E", side: "#94702D" }
        : tone === "brand"
          ? { top: "#0D7821", front: "#0D7821", side: "#08421F" }
          : { top: "#123A5E", front: "#0A2A47", side: "#061D34" };
    return (
      <g transform={`translate(${x} ${y})`}>
        <polygon points="0,22 78,0 156,22 78,44" fill={fills.top} />
        <polygon points="0,22 78,44 78,84 0,62" fill={fills.front} />
        <polygon points="78,44 156,22 156,62 78,84" fill={fills.side} />
        <polyline points="0,22 78,44 156,22" fill="none" stroke="#E9D29B" strokeWidth="1" opacity="0.7" />
        <polyline points="0,62 78,84 156,62" fill="none" stroke="#000" strokeWidth="1" opacity="0.25" />
        <polyline points="78,44 78,84" fill="none" stroke="#000" strokeWidth="1" opacity="0.25" />
        {Array.from({ length: 9 }).map((_, index) => (
          <line
            key={index}
            x1={9 + index * 8}
            y1={28 - index * 1.7}
            x2={9 + index * 8}
            y2={68 - index * 1.7}
            stroke="rgba(255,255,255,0.09)"
            strokeWidth="1"
          />
        ))}
        <g transform="translate(14 38)">
          <rect width="30" height="11" rx="1.5" fill="rgba(253,202,5,0.95)" />
          <text x="15" y="8.4" textAnchor="middle" fontSize="6.2" fontWeight="700" fill="#050404" fontFamily="Outfit Variable, sans-serif" letterSpacing="0.6">
            SEVIR
          </text>
        </g>
        <g opacity="0.55">
          <rect x="132" y="38" width="9" height="22" rx="1" fill="#050404" />
          <rect x="134" y="40" width="5" height="3" fill="#FDCA05" />
        </g>
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 520 440"
      className={className}
      fill="none"
      role="img"
      aria-label="Container stack illustration"
    >
      <defs>
        <radialGradient id="stack-glow" cx="50%" cy="50%">
          <stop stopColor="#0D7821" stopOpacity="0.4" />
          <stop offset="1" stopColor="#0D7821" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="stack-ring" x1="60" y1="40" x2="450" y2="400" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FDCA05" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FDCA05" stopOpacity="0" />
        </linearGradient>
      </defs>

      <circle cx="260" cy="235" r="200" fill="url(#stack-glow)" />
      <circle cx="260" cy="235" r="176" stroke="url(#stack-ring)" strokeWidth="1" strokeDasharray="3 8" />
      <circle cx="260" cy="235" r="132" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
      <ellipse cx="270" cy="352" rx="168" ry="24" fill="#020B15" opacity="0.4" />

      <g opacity="0.95">
        <Container x={96} y={268} tone="brand" />
        <Container x={268} y={268} tone="navy" />
        <Container x={150} y={228} tone="navy" />
        <Container x={230} y={190} tone="gold" />
      </g>

      <g opacity="0.55" stroke="#FDCA05" strokeWidth="1">
        <path d="M230 34v72" strokeDasharray="4 6" />
        <circle cx="230" cy="34" r="4" fill="#FDCA05" />
        <path d="M208 126h44" strokeWidth="2" />
        <path d="M214 126l-8 16M246 126l8 16" strokeWidth="1" />
      </g>

      <g transform="translate(370 88)" opacity="0.9">
        <circle r="44" stroke="rgba(253,202,5,0.35)" strokeWidth="1" />
        <circle r="34" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <path d="M-14 6h28l-4 8h-20l-4-8Z" fill="#F6F9FC" opacity="0.85" />
        <path d="M-7 -1h14v5h-14z" fill="#FDCA05" />
      </g>
    </svg>
  );
}
