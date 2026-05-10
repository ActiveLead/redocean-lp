"use client";
import { motion, useReducedMotion } from "framer-motion";
import SectionShell from "../SectionShell";
import Eyebrow from "../Eyebrow";
import Bubbles from "../decorations/Bubbles";

export default function Section10Anchor() {
  const reduce = useReducedMotion();
  return (
    <SectionShell ariaLabel="העוגן — אחריות" className="relative py-28 sm:py-44">
      <Bubbles count={10} />
      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1fr,1.2fr] lg:items-center">
          <motion.div
            initial={reduce ? false : { y: -120, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], type: "spring", damping: 18 }}
            className="relative mx-auto aspect-square w-full max-w-sm"
          >
            <Anchor />
          </motion.div>
          <div>
            <Eyebrow>תחנה 10 · העוגן</Eyebrow>
            <motion.h2
              initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.2, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display text-3xl font-black leading-tight text-white text-glow sm:text-5xl md:text-6xl"
            >
              העוגן
              <br />
              <span className="text-white/70">האחריות</span>
            </motion.h2>
            <div className="mt-8 space-y-5 text-pretty text-base leading-relaxed text-white/80 sm:text-lg">
              {[
                <>
                  לא תשמע כאן הבטחות מפוצצות
                  <br />
                  שיגרמו לך להפליג בדמיון.
                </>,
                <>
                  במקום הזה —
                  <br />
                  אתן לך עוגן אחר.
                </>,
              ].map((content, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.9, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                >
                  {content}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -4, scale: 1.02 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="glass-strong mt-10 rounded-2xl p-7 cursor-default"
            >
              <div className="text-xs uppercase tracking-[0.3em] text-teal-glow">אחריות ברורה</div>
              <p className="mt-3 font-display text-xl font-bold leading-snug text-white sm:text-2xl">
                אם לא תחזיר את ההשקעה בחודש הראשון,
                <br />
                <span className="text-glow-strong">תקבל את כל הכסף חזרה.</span>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

function Anchor() {
  return (
    <svg viewBox="0 0 300 300" className="h-full w-full stroke-glow">
      <defs>
        <linearGradient id="anchorMetal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bfeaf6" />
          <stop offset="100%" stopColor="#0a3a4a" />
        </linearGradient>
      </defs>
      {/* chain */}
      {Array.from({ length: 6 }).map((_, i) => (
        <ellipse
          key={i}
          cx="150"
          cy={20 + i * 16}
          rx="6"
          ry="9"
          fill="none"
          stroke="url(#anchorMetal)"
          strokeWidth="2"
        />
      ))}
      {/* ring */}
      <circle cx="150" cy="130" r="14" fill="none" stroke="url(#anchorMetal)" strokeWidth="4" />
      {/* shaft */}
      <rect x="146" y="144" width="8" height="100" fill="url(#anchorMetal)" />
      {/* crossbar */}
      <rect x="115" y="160" width="70" height="6" rx="2" fill="url(#anchorMetal)" />
      {/* arms */}
      <path
        d="M150,244 C120,244 95,225 90,200 L100,205 C108,224 124,236 150,236 Z"
        fill="url(#anchorMetal)"
      />
      <path
        d="M150,244 C180,244 205,225 210,200 L200,205 C192,224 176,236 150,236 Z"
        fill="url(#anchorMetal)"
      />
      {/* flukes */}
      <path d="M86,200 L74,184 L100,200 Z" fill="#bfeaf6" />
      <path d="M214,200 L226,184 L200,200 Z" fill="#bfeaf6" />

      {/* sea floor settle */}
      <ellipse cx="150" cy="270" rx="120" ry="10" fill="#02060d" opacity="0.7" />
      <ellipse cx="150" cy="270" rx="80" ry="6" fill="#5ee9ff" opacity="0.15" />
    </svg>
  );
}
