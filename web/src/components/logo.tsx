/** CareShore logo: sunrise over the backwaters, the moment a journey reaches a safe shore. */
export function LogoMark({ size = 36, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden focusable="false">
      <defs>
        <clipPath id="cs-tile"><rect width="48" height="48" rx="13" /></clipPath>
      </defs>
      <g clipPath="url(#cs-tile)">
        <rect width="48" height="48" fill="#0b3a3a" />
        <circle cx="24" cy="25" r="10" fill="#e8a33d" />
        <path d="M0 29 C8 25 16 33 24 29 S40 25 48 29 V48 H0 Z" fill="#0e6b66" />
        <path d="M7 37.5 C12.5 34.5 18 40.5 24 37.5 S35.5 34.5 41 37.5" fill="none" stroke="#e3efea" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function Logo({ tone = "dark", tagline = false }: { tone?: "dark" | "light"; tagline?: boolean }) {
  const care = tone === "dark" ? "text-ink" : "text-white";
  const shore = tone === "dark" ? "text-teal" : "text-sun";
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.45rem] font-semibold tracking-tight">
          <span className={care}>Care</span><span className={shore}>Shore</span>
        </span>
        {tagline && <span className={`mt-1 text-[11px] tracking-wide ${tone === "dark" ? "text-muted" : "text-white/70"}`}>Your shore of care in Kerala</span>}
      </span>
    </span>
  );
}
