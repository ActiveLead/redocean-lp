"use client";
import SectionShell from "../SectionShell";
import Eyebrow from "../Eyebrow";

export default function Section02Storm() {
  return (
    <SectionShell ariaLabel="התחזית — סערה" className="relative py-28 sm:py-40">
      {/* storm clouds */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-[40%] overflow-hidden">
        <div className="absolute -top-20 left-[-10%] h-72 w-[60%] rounded-full bg-gradient-to-b from-abyss-700 to-transparent blur-3xl opacity-70" />
        <div className="absolute -top-10 right-[-10%] h-72 w-[55%] rounded-full bg-gradient-to-b from-deep-800 to-transparent blur-3xl opacity-70" />
        <div className="absolute top-10 left-[20%] h-60 w-[60%] rounded-full bg-gradient-to-b from-abyss-800 to-transparent blur-3xl opacity-50" />
      </div>

      {/* lightning */}
      <div
        aria-hidden
        className="absolute left-[35%] top-0 h-[35%] w-[2px] bg-gradient-to-b from-white via-teal-glow/70 to-transparent opacity-0 animate-flicker"
        style={{ animationDuration: "9s" }}
      />
      <div
        aria-hidden
        className="absolute right-[20%] top-0 h-[28%] w-[2px] bg-gradient-to-b from-white via-cyan-200/60 to-transparent opacity-0 animate-flicker"
        style={{ animationDuration: "12s", animationDelay: "3s" }}
      />

      {/* rain */}
      <div aria-hidden className="absolute inset-0 overflow-hidden opacity-40">
        {Array.from({ length: 40 }).map((_, i) => (
          <span
            key={i}
            className="absolute block w-px bg-gradient-to-b from-transparent via-teal-glow/40 to-transparent"
            style={{
              height: 60 + Math.random() * 60,
              left: `${Math.random() * 100}%`,
              top: `-${Math.random() * 30}%`,
              animation: `rise ${4 + Math.random() * 4}s linear ${Math.random() * 4}s infinite reverse`,
              opacity: 0.3 + Math.random() * 0.4,
            }}
          />
        ))}
      </div>

      {/* nautical map lines */}
      <svg
        aria-hidden
        viewBox="0 0 1200 600"
        className="absolute inset-0 h-full w-full opacity-[0.12]"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern id="mapDots" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="#5ee9ff" />
          </pattern>
        </defs>
        <rect width="1200" height="600" fill="url(#mapDots)" />
        <path
          d="M50,500 C300,420 500,460 700,300 C900,180 1050,220 1180,120"
          stroke="#5ee9ff"
          strokeWidth="1.5"
          strokeDasharray="6 8"
          fill="none"
          className="animate-[shimmer_10s_linear_infinite]"
        />
      </svg>

      <div className="relative mx-auto max-w-4xl px-6 sm:px-8 text-center">
        <Eyebrow>תחנה 02 · התחזית</Eyebrow>
        <h2 className="mt-6 font-display text-3xl font-black leading-tight text-white text-glow sm:text-5xl md:text-6xl">
          התחזית
          <br />
          <span className="text-white/70">סערה וחשש להצפה</span>
        </h2>

        <div className="mx-auto mt-12 max-w-2xl space-y-5 text-pretty text-base leading-relaxed text-white/75 sm:text-lg">
          <p>
            הקלות ביצירת התוכן ובהפצה שלו, הביאה להצפה ברשתות
            <br />
            שגרמה לקהל להיות סקפטי יותר מאי פעם.
          </p>
          <p>
            הקהל כבר לא מאמין לבולשיט שיווקי
            <br />
            או להבטחות מכל מיני מומחים באינסטגרם.
          </p>
          <p className="text-white">
            השינוי הקיצוני הזה דורש גם מאיתנו
            <br />
            לקרוא את המפה ולנווט בהתאם.
          </p>
        </div>
      </div>
    </SectionShell>
  );
}
