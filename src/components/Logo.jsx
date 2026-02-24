export default function Logo({ small = false, light = false }) {
  const size = small ? "h-8 w-8" : "h-10 w-10";
  const textSize = small ? "text-base" : "text-lg";
  const subTextSize = small ? "text-[11px]" : "text-xs";
  const titleColor = light ? "text-white" : "text-brand-navy";
  const subtitleColor = light ? "text-brand-yellow" : "text-brand-blue";

  return (
    <div className="flex items-center gap-2">
      <svg
        viewBox="0 0 120 120"
        className={`${size} drop-shadow-sm`}
        aria-label="VoltCraft Engineering Logo"
        role="img"
      >
        <defs>
          <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#123b73" />
            <stop offset="100%" stopColor="#0b1f3a" />
          </linearGradient>
        </defs>
        <path
          d="M60 8L102 26V58C102 86 82 103 60 112C38 103 18 86 18 58V26L60 8Z"
          fill="url(#shieldGrad)"
        />
        <path d="M72 24L46 60H62L48 94L82 50H64L72 24Z" fill="#ffd22e" />
        <circle cx="60" cy="60" r="56" fill="none" stroke="#ffd22e" strokeWidth="4" />
      </svg>
      <div className="leading-tight">
        <p className={`font-display font-semibold tracking-wide ${titleColor} ${textSize}`}>
          VoltCraft
        </p>
        <p className={`${subTextSize} font-semibold uppercase tracking-[0.18em] ${subtitleColor}`}>
          Engineering
        </p>
      </div>
    </div>
  );
}
