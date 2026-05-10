"use client";
import { motion, useReducedMotion } from "framer-motion";
import SectionShell from "../SectionShell";
import Eyebrow from "../Eyebrow";

export default function Section04Crash() {
  const reduce = useReducedMotion();
  return (
    <SectionShell ariaLabel="סכנת התרסקות" className="relative py-28 sm:py-36">
      {/* red ambient glow */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_60%,_rgba(201,20,20,0.12),_transparent_60%)]" />

      <div className="relative mx-auto max-w-5xl px-6 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr,1.2fr] lg:items-center">
          <motion.div
            initial={reduce ? false : { scale: 0.85, opacity: 0, rotate: -6 }}
            whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-sm"
          >
            <WarningSymbol />
            <div className="absolute inset-0 rounded-full bg-sang-500/10 blur-3xl animate-glowPulse" />
          </motion.div>

          <div>
            <Eyebrow tone="red">תחנה 04 · אזהרה</Eyebrow>
            <motion.h2
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display text-3xl font-black leading-tight text-white text-glow-red sm:text-5xl md:text-6xl"
            >
              סכנת התרסקות
            </motion.h2>

            <div className="mt-8 space-y-5 text-pretty text-base leading-relaxed text-white/85 sm:text-lg">
              {[
                <>
                  לקוחות שואבי אנרגיה,
                  <br />
                  ולידים שמתקשרים רק כדי{" "}
                  <span className="text-sang-400">״לבדוק״</span>
                  <br />
                  על חשבון הזמן האישי שלך.
                </>,
                <>
                  יומן מלא שיחות שלא מביאות לשום מקום,
                  <br />
                  ובסוף החודש המספרים לא סוגרים.
                </>,
                <span className="font-semibold text-white">
                  זו לא תקופה קשה — זה מודל שבור.
                  <br />
                  וצריך לתקן אותו מהשורש.
                </span>,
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
      <g transform="translate(150 150)" opacity="0.5">
        <circle r="62" fill="none" stroke="#ff3232" strokeWidth="1" strokeDasharray="4 6" />
      </g>
    </svg>
  );
}
