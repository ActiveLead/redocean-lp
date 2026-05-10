"use client";
import SectionShell from "../SectionShell";
import Eyebrow from "../Eyebrow";

export default function Section05Pirates() {
  return (
    <SectionShell ariaLabel="שודדים לפניך" className="relative py-28 sm:py-36">
      {/* red glow line */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-l from-transparent via-sang-500/70 to-transparent shadow-[0_0_20px_rgba(255,50,50,0.6)]"
      />

      <div className="relative mx-auto max-w-5xl px-6 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr,1fr] lg:items-center">
          <div>
            <Eyebrow tone="red">תחנה 05 · אויב במים</Eyebrow>
            <h2 className="mt-6 font-display text-3xl font-black leading-tight text-white text-glow-red sm:text-5xl md:text-6xl">
              שודדים לפניך!
            </h2>
            <div className="mt-8 space-y-5 text-pretty text-base leading-relaxed text-white/85 sm:text-lg">
              <p>
                לקוחות שואבי אנרגיה,
                <br />
                ולידים שמתקשרים רק כדי ״לבדוק״
                <br />
                על חשבון הזמן האישי שלך.
              </p>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-sm">
            <PirateFlag />
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

function PirateFlag() {
  return (
    <svg viewBox="0 0 300 300" className="h-full w-full">
      <defs>
        <linearGradient id="flagGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a0606" />
          <stop offset="100%" stopColor="#070202" />
        </linearGradient>
        <radialGradient id="redHalo" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#c91414" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#c91414" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="150" cy="150" r="140" fill="url(#redHalo)" />

      {/* mast */}
      <line x1="60" y1="20" x2="60" y2="280" stroke="#1a1a1a" strokeWidth="3" />
      {/* flag (waving) */}
      <path
        d="M60,40 C140,30 220,55 270,40 C260,80 280,110 270,140 C220,128 140,148 60,138 Z"
        fill="url(#flagGrad)"
        stroke="#ff3232"
        strokeOpacity="0.4"
        strokeWidth="1"
      />

      {/* skull */}
      <g transform="translate(165 90)" opacity="0.92">
        <ellipse cx="0" cy="0" rx="32" ry="28" fill="#e9eef2" />
        <rect x="-14" y="22" width="28" height="14" rx="3" fill="#e9eef2" />
        <rect x="-14" y="34" width="6" height="10" fill="#070202" />
        <rect x="-3" y="34" width="6" height="10" fill="#070202" />
        <rect x="8" y="34" width="6" height="10" fill="#070202" />
        <ellipse cx="-10" cy="-2" rx="6" ry="8" fill="#070202" />
        <ellipse cx="10" cy="-2" rx="6" ry="8" fill="#070202" />
        <circle cx="-10" cy="-2" r="2" fill="#ff3232" className="animate-flicker" />
        <circle cx="10" cy="-2" r="2" fill="#ff3232" className="animate-flicker" />
        <path d="M-4,12 L0,18 L4,12 Z" fill="#070202" />
      </g>
      {/* crossed sabers */}
      <g transform="translate(165 140)" stroke="#e9eef2" strokeWidth="3" strokeLinecap="round" opacity="0.9">
        <line x1="-30" y1="-30" x2="30" y2="30" />
        <line x1="30" y1="-30" x2="-30" y2="30" />
      </g>
    </svg>
  );
}
