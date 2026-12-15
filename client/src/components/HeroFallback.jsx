import './HeroFallback.css';

export default function HeroFallback() {
  return (
    <div className="hero-fallback" aria-hidden="true">
      <svg
        viewBox="0 0 420 420"
        fill="none"
        className="hero-fallback__svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="hf-leaf-core" cx="50%" cy="68%" r="58%">
            <stop offset="0%" stopColor="#237836" stopOpacity="0.92" />
            <stop offset="48%" stopColor="#62a84a" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#e4eed2" stopOpacity="0.35" />
          </radialGradient>
          <radialGradient id="hf-rose-core" cx="50%" cy="55%" r="55%">
            <stop offset="0%" stopColor="#ee5f96" stopOpacity="0.82" />
            <stop offset="55%" stopColor="#f7b6cc" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#fdecf3" stopOpacity="0.22" />
          </radialGradient>
          <linearGradient id="hf-glass-pill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#cfe2b8" stopOpacity="0.26" />
          </linearGradient>
        </defs>

        {/* Outer frosted glass ring */}
        <circle
          cx="210"
          cy="210"
          r="158"
          fill="url(#hf-glass-pill)"
          stroke="rgba(255,255,255,0.75)"
          strokeWidth="1.5"
        />

        {/* Botanical leaf silhouette */}
        <path
          d="M148 312 C95 232, 128 118, 224 88 C294 66, 336 132, 304 218 C272 304, 186 352, 148 312 Z"
          fill="url(#hf-leaf-core)"
          stroke="rgba(255,255,255,0.65)"
          strokeWidth="1.2"
        />

        {/* Rose quartz accent pill */}
        <rect
          x="196"
          y="102"
          width="92"
          height="148"
          rx="46"
          transform="rotate(14 242 176)"
          fill="url(#hf-rose-core)"
          stroke="rgba(255,255,255,0.78)"
          strokeWidth="1.5"
        />

        {/* Frosted pedestal pill */}
        <ellipse
          cx="210"
          cy="318"
          rx="116"
          ry="24"
          fill="url(#hf-glass-pill)"
          stroke="rgba(255,255,255,0.72)"
          strokeWidth="1.2"
        />

        {/* Dew droplets */}
        <circle cx="136" cy="146" r="10" fill="rgba(255,255,255,0.72)" />
        <circle cx="292" cy="256" r="14" fill="rgba(255,255,255,0.64)" />
        <circle cx="164" cy="248" r="7" fill="rgba(255,255,255,0.78)" />
      </svg>
    </div>
  );
}
