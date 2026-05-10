"use client";

export default function SunkenShip({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMid meet"
      className={className}
    >
      <defs>
        <linearGradient id="hull" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a1c3a" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#01040a" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="mast" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a1c3a" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#01040a" stopOpacity="0.95" />
        </linearGradient>
        <radialGradient id="halo" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#5ee9ff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#5ee9ff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="600" cy="320" rx="700" ry="220" fill="url(#halo)" />

      {/* sails / ragged */}
      <path
        d="M380,80 L420,80 L420,260 L380,260 Z"
        fill="url(#mast)"
      />
      <path
        d="M420,110 C520,120 600,150 660,200 L420,260 Z"
        fill="#0a1c3a"
        opacity="0.55"
      />
      <path
        d="M420,150 C500,160 560,180 620,210 L420,240 Z"
        fill="#040b18"
        opacity="0.7"
      />

      <path
        d="M740,60 L778,60 L778,260 L740,260 Z"
        fill="url(#mast)"
      />
      <path
        d="M778,90 C880,110 950,150 1000,210 L778,260 Z"
        fill="#0a1c3a"
        opacity="0.5"
      />

      {/* hull */}
      <path
        d="M120,300 C260,360 940,360 1080,300 L1020,460 C940,520 260,520 180,460 Z"
        fill="url(#hull)"
      />
      <path
        d="M180,360 L1020,360"
        stroke="#5ee9ff"
        strokeOpacity="0.08"
        strokeWidth="2"
      />
      {/* portholes */}
      {Array.from({ length: 9 }).map((_, i) => (
        <circle
          key={i}
          cx={260 + i * 80}
          cy={400}
          r={8}
          fill="#5ee9ff"
          fillOpacity="0.18"
        />
      ))}
      {/* broken hull */}
      <path
        d="M540,460 L580,440 L600,470 L640,445 L660,475 L700,455"
        stroke="#01040a"
        strokeWidth="6"
        fill="none"
      />
      {/* sea floor */}
      <path
        d="M0,520 C300,560 700,480 1200,540 L1200,600 L0,600 Z"
        fill="#01040a"
      />
    </svg>
  );
}
