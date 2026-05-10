"use client";
import { motion, useReducedMotion } from "framer-motion";
import SectionShell from "../SectionShell";
import Eyebrow from "../Eyebrow";

export default function Section09Crew() {
  const reduce = useReducedMotion();
  return (
    <SectionShell ariaLabel="הצוות שבספינה" className="relative py-28 sm:py-40 section-divider">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-teal-glow/40 to-transparent" />

      <div className="relative mx-auto max-w-5xl px-6 sm:px-8 text-center">
        <Eyebrow>תחנה 09 · הצוות</Eyebrow>
        <motion.h2
          initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-display text-balance text-3xl font-black leading-tight text-white text-glow sm:text-5xl md:text-6xl"
        >
          הצוות שבספינה
          <br />
          <span className="text-white/70">אתה לא הקפטן היחידי</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          animate={reduce ? undefined : { x: [-10, 10, -10] }}
          className="relative mx-auto mt-16 w-full max-w-3xl"
        >
          <SailingShip />
        </motion.div>

        <div className="mx-auto mt-10 max-w-2xl space-y-5 text-pretty text-base leading-relaxed text-white/80 sm:text-lg">
          {[
            <>אתם לא יוצאים למסע הזה לבד.</>,
            <>
              יחד איתכם יש צוות מסור בספינה
              <br />
              שמבטיח שהספינה הזו תדע לעמוד מול כל סופה וסערה
              <br />
              שעוד תגיע, ותגיע,
              <br />
              <span className="text-white">כי אלה החיים בישראל.</span>
            </>,
          ].map((content, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: 0.3 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              {content}
            </motion.p>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

function SailingShip() {
  return (
    <svg viewBox="0 0 800 320" className="h-auto w-full">
      <defs>
        <linearGradient id="hopeSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5ee9ff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#5ee9ff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hullCrew" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a3a4a" />
          <stop offset="100%" stopColor="#02060d" />
        </linearGradient>
        <linearGradient id="sailCrew" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#bfeaf6" stopOpacity="0.75" />
        </linearGradient>
      </defs>

      {/* hopeful halo */}
      <ellipse cx="400" cy="200" rx="380" ry="120" fill="url(#hopeSky)" />

      {/* masts */}
      <line x1="350" y1="40" x2="350" y2="220" stroke="#0a3a4a" strokeWidth="3" />
      <line x1="470" y1="60" x2="470" y2="220" stroke="#0a3a4a" strokeWidth="3" />

      {/* sails - elegant */}
      <path d="M350,50 Q280,120 350,210 Z" fill="url(#sailCrew)" opacity="0.95" />
      <path d="M350,70 Q420,130 350,200 Z" fill="url(#sailCrew)" opacity="0.85" />
      <path d="M470,70 Q540,130 470,210 Z" fill="url(#sailCrew)" opacity="0.9" />

      {/* hull */}
      <path
        d="M270,225 L555,225 L520,275 L300,275 Z"
        fill="url(#hullCrew)"
        stroke="#5ee9ff"
        strokeOpacity="0.4"
      />
      {/* crew dots */}
      {[310, 350, 390, 430, 470, 510].map((x, i) => (
        <g key={i}>
          <circle cx={x} cy={218} r={3} fill="#5ee9ff" opacity="0.85" className="animate-pulseGlow" style={{ animationDelay: `${i * 0.3}s` }} />
          <line x1={x} y1={221} x2={x} y2={232} stroke="#5ee9ff" strokeOpacity="0.5" strokeWidth="1.5" />
        </g>
      ))}

      {/* flag */}
      <line x1="350" y1="40" x2="350" y2="20" stroke="#0a3a4a" strokeWidth="2" />
      <path d="M350,20 L390,28 L350,38 Z" fill="#5ee9ff" opacity="0.85" />

      {/* water */}
      <path
        d="M120,290 C220,275 320,300 420,285 C520,270 620,300 720,285 L720,320 L120,320 Z"
        fill="#04263f"
        opacity="0.85"
      />
      <path
        d="M120,295 C220,285 320,305 420,290 C520,275 620,305 720,290"
        stroke="#5ee9ff"
        strokeOpacity="0.4"
        strokeWidth="1"
        fill="none"
      />
    </svg>
  );
}
