"use client";
import { motion, useReducedMotion } from "framer-motion";
import SectionShell from "../SectionShell";
import Eyebrow from "../Eyebrow";

export default function Section06Compass() {
  const reduce = useReducedMotion();
  return (
    <SectionShell ariaLabel="המצפן — איך לנווט" className="relative py-28 sm:py-40 section-divider">
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-abyss-950 via-deep-900/40 to-abyss-950" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <Compass animated={!reduce} />
          </div>
          <div>
            <Eyebrow>תחנה 06 · המצפן</Eyebrow>
            <h2 className="mt-6 font-display text-3xl font-black leading-tight text-white text-glow sm:text-5xl md:text-6xl">
              המצפן
              <br />
              <span className="text-white/70">איך לנווט בעידן החדש</span>
            </h2>
            <div className="mt-8 space-y-5 text-pretty text-base leading-relaxed text-white/80 sm:text-lg">
              {[
                <>
                  הפתרון הוא לא לצעוק יותר חזק מהמתחרים.
                  <br />
                  הוא לשנות את שדה הקרב כולו.
                </>,
                <>
                  כשאתה ממוצב נכון — הלקוחות הנכונים
                  <br />
                  מוצאים אותך בעצמם, בלי להשוות מחירים.
                </>,
                <span className="font-semibold text-white">
                  זה מה שמצפן אמיתי עושה:
                  <br />
                  מוביל אל המקום שבו אין מתחרים.
                </span>,
              ].map((content, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                >
                  {content}
                </motion.p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

function Compass({ animated }: { animated: boolean }) {
  return (
    <div className="relative h-full w-full">
      {/* route lines */}
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full opacity-40">
        <path
          d="M30,370 C140,300 200,260 360,40"
          stroke="#5ee9ff"
          strokeWidth="1.2"
          strokeDasharray="3 6"
          fill="none"
          className="animate-[shimmer_8s_linear_infinite]"
        />
        <path
          d="M40,200 C160,180 240,220 380,160"
          stroke="#5ee9ff"
          strokeOpacity="0.5"
          strokeWidth="1"
          strokeDasharray="2 8"
          fill="none"
        />
      </svg>

      <svg viewBox="0 0 400 400" className="relative h-full w-full">
        <defs>
          <radialGradient id="compassFace" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#073554" />
            <stop offset="100%" stopColor="#02060d" />
          </radialGradient>
          <radialGradient id="needleGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#5ee9ff" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#5ee9ff" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* outer ring */}
        <circle cx="200" cy="200" r="170" fill="none" stroke="#5ee9ff" strokeOpacity="0.3" strokeWidth="1" />
        <circle cx="200" cy="200" r="160" fill="url(#compassFace)" stroke="#5ee9ff" strokeOpacity="0.5" strokeWidth="1.5" />

        {/* tick marks */}
        {Array.from({ length: 60 }).map((_, i) => {
          const angle = (i * 6 * Math.PI) / 180;
          const r1 = i % 5 === 0 ? 142 : 150;
          const r2 = 158;
          const x1 = 200 + Math.sin(angle) * r1;
          const y1 = 200 - Math.cos(angle) * r1;
          const x2 = 200 + Math.sin(angle) * r2;
          const y2 = 200 - Math.cos(angle) * r2;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#5ee9ff"
              strokeOpacity={i % 5 === 0 ? 0.7 : 0.3}
              strokeWidth={i % 5 === 0 ? 1.5 : 0.8}
            />
          );
        })}

        {/* cardinal letters */}
        <text x="200" y="58" textAnchor="middle" fill="#5ee9ff" fontWeight="800" fontSize="16">N</text>
        <text x="200" y="356" textAnchor="middle" fill="#ffffff" fillOpacity="0.7" fontWeight="700" fontSize="14">S</text>
        <text x="58" y="206" textAnchor="middle" fill="#ffffff" fillOpacity="0.7" fontWeight="700" fontSize="14">W</text>
        <text x="345" y="206" textAnchor="middle" fill="#ffffff" fillOpacity="0.7" fontWeight="700" fontSize="14">E</text>
      </svg>

      {/* needle - rotates and locks */}
      <motion.div
        animate={
          animated
            ? { rotate: [0, 70, -40, 30, -10, 18] }
            : undefined
        }
        transition={{ duration: 6, ease: [0.4, 0, 0.2, 1], times: [0, 0.25, 0.45, 0.65, 0.85, 1] }}
        className="absolute inset-0 flex items-center justify-center"
        style={{ transformOrigin: "50% 50%" }}
      >
        <svg viewBox="0 0 400 400" className="h-full w-full">
          <ellipse cx="200" cy="200" rx="80" ry="80" fill="url(#needleGlow)" />
          <path d="M200,75 L210,200 L200,205 L190,200 Z" fill="#5ee9ff" className="stroke-glow" />
          <path d="M200,325 L210,200 L200,195 L190,200 Z" fill="#ffffff" fillOpacity="0.85" />
          <circle cx="200" cy="200" r="8" fill="#02060d" stroke="#5ee9ff" strokeWidth="1.5" />
        </svg>
      </motion.div>
    </div>
  );
}
