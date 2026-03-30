const SoftyLogo = ({ compact = false }) => {
  return (
    <div className="flex items-center gap-3">
      <svg
        width={compact ? "40" : "48"}
        height={compact ? "40" : "48"}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-label="Softy logo"
      >
        <rect x="4" y="4" width="56" height="56" rx="20" fill="url(#softy-gradient)" />
        <path
          d="M19 37.5C19 30.0442 25.0442 24 32.5 24H45V28.5H32.5C27.5294 28.5 23.5 32.5294 23.5 37.5C23.5 42.4706 27.5294 46.5 32.5 46.5H38C40.4853 46.5 42.5 44.4853 42.5 42C42.5 39.5147 40.4853 37.5 38 37.5H24V33H38C42.9706 33 47 37.0294 47 42C47 46.9706 42.9706 51 38 51H32.5C25.0442 51 19 44.9558 19 37.5Z"
          fill="white"
        />
        <circle cx="21" cy="21" r="4" fill="#DCFCE7" />
        <defs>
          <linearGradient id="softy-gradient" x1="10" y1="8" x2="55" y2="56" gradientUnits="userSpaceOnUse">
            <stop stopColor="#22C55E" />
            <stop offset="1" stopColor="#14532D" />
          </linearGradient>
        </defs>
      </svg>
      {!compact ? (
        <div>
          <p className="text-lg font-semibold text-slate-900">Softy</p>
          <p className="text-sm text-slate-500">Smart SDLC Assistant</p>
        </div>
      ) : null}
    </div>
  );
};

export default SoftyLogo;
