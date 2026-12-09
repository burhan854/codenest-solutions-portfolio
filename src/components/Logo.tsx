type LogoProps = {
  className?: string;
};

/** CodeNest mark: a nest-shaped frame with a code bracket at its core. */
export default function Logo({ className = "" }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 48 48" aria-hidden="true" className="h-10 w-10 shrink-0">
        <defs>
          <linearGradient id="cn-grad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#7fb0ff" />
            <stop offset="1" stopColor="#1f6bff" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="46" height="46" rx="14" fill="#08142f" stroke="url(#cn-grad)" strokeWidth="1.5" />
        <path
          d="M14 12c-3 0-5 2-5 5v14c0 3 2 5 5 5"
          fill="none"
          stroke="url(#cn-grad)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M34 12c3 0 5 2 5 5v14c0 3-2 5-5 5"
          fill="none"
          stroke="url(#cn-grad)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M21 18l-4 6 4 6M27 18l4 6-4 6"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="leading-none">
        <span className="font-display block text-lg font-semibold tracking-tight">CodeNest</span>
        <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-electric-300">
          Solutions
        </span>
      </div>
    </div>
  );
}
