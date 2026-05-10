"use client";
import SectionShell from "../SectionShell";
import Eyebrow from "../Eyebrow";

export default function Section04Crash() {
  return (
    <SectionShell ariaLabel="סכנת התרסקות" className="relative py-28 sm:py-36">
      <div className="relative mx-auto max-w-5xl px-6 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr,1.2fr] lg:items-center">
          <div className="relative mx-auto w-full max-w-sm">
            <WarningSymbol />
            <div className="absolute inset-0 rounded-full bg-sang-500/10 blur-3xl" />
          </div>
          <div>
            <Eyebrow tone="red">תחנה 04 · אזהרה</Eyebrow>
            <h2 className="mt-6 font-display text-3xl font-black leading-tight text-white text-glow-red sm:text-5xl md:text-6xl">
              סכנת התרסקות
            </h2>
            <div className="mt-8 space-y-5 text-pretty text-base leading-relaxed text-white/85 sm:text-lg">
              <p>
                לקוחות שואבי אנרגיה,
                <br />
                ולידים שמתקשרים רק כדי <span className="text-sang-400">״לבדוק״</span>
                <br />
                על חשבון הזמן האישי שלך.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

function WarningSymbol() {
  return (
    <svg viewBox="0 0 300 300" className="h-full w-full stroke-glow-red">
      <defs>
        <linearGradient id="wgrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff6464" />
          <stop offset="100%" stopColor="#7a0e0e" />
        </linearGradient>
      </defs>
      {/* outer pulsing ring */}
      <circle
        cx="150"
        cy="150"
        r="130"
        fill="none"
        stroke="url(#wgrad)"
        strokeWidth="1.5"
        strokeDasharray="2 8"
        className="animate-spinSlow"
        style={{ transformOrigin: "150px 150px" }}
      />
      <circle cx="150" cy="150" r="105" fill="none" stroke="#ff3232" strokeOpacity="0.35" strokeWidth="1" />
      {/* triangle */}
      <path
        d="M150,55 L245,225 L55,225 Z"
        fill="none"
        stroke="url(#wgrad)"
        strokeWidth="3"
        strokeLinejoin="round"
        className="animate-flicker"
      />
      <line x1="150" y1="110" x2="150" y2="180" stroke="#ff6464" strokeWidth="6" strokeLinecap="round" />
      <circle cx="150" cy="205" r="4.5" fill="#ff6464" />

      {/* broken wheel suggestion */}
      <g transform="translate(150 150)" opacity="0.5">
        <circle r="62" fill="none" stroke="#ff3232" strokeWidth="1" strokeDasharray="4 6" />
      </g>
    </svg>
  );
}
