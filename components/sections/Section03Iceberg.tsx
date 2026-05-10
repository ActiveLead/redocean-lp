"use client";
import { motion, useReducedMotion } from "framer-motion";
import SectionShell from "../SectionShell";
import Eyebrow from "../Eyebrow";
import Bubbles from "../decorations/Bubbles";

export default function Section03Iceberg() {
  const reduce = useReducedMotion();
  return (
    <SectionShell ariaLabel="הקרחון — לידים בשלים מול קפואים" className="relative py-28 sm:py-40 section-divider">
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-transparent via-deep-900/40 to-abyss-950" />
      <Bubbles count={12} />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>תחנה 03 · הקרחון</Eyebrow>
          <h2 className="mt-6 font-display text-3xl font-black leading-tight text-white text-glow sm:text-5xl md:text-6xl">
            הקרחון
          </h2>
          <p className="mt-3 text-white/60">לידים בשלים · לידים קפואים</p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.1fr,1fr] lg:items-center">
          <motion.div
            animate={reduce ? undefined : { y: [0, -14, 0], rotate: [-0.4, 0.4, -0.4] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="relative mx-auto aspect-square w-full max-w-md"
          >
            <Iceberg />
          </motion.div>

          <div className="space-y-6 text-pretty text-base leading-relaxed text-white/80 sm:text-lg">
            <motion.div
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="glass rounded-2xl p-6 cursor-default"
            >
              <div className="text-xs uppercase tracking-[0.25em] text-teal-glow">מעל המים</div>
              <div className="mt-1 font-display text-2xl font-bold text-white">לידים בשלים</div>
              <p className="mt-2 text-sm text-white/60">
                הקצה הגלוי. אלה שמוכנים לקנות עכשיו.
              </p>
            </motion.div>
            <motion.div
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="glass rounded-2xl p-6 border-white/5 cursor-default"
            >
              <div className="text-xs uppercase tracking-[0.25em] text-white/40">מתחת לפני המים</div>
              <div className="mt-1 font-display text-2xl font-bold text-white/90">לידים קפואים</div>
              <p className="mt-2 text-sm text-white/55">
                הגוש הענק והבלתי נראה — שיגרור אותך למטה אם תנסה למכור להם בכוח.
              </p>
            </motion.div>
            <p className="border-r-2 border-sang-500/60 pr-4 text-white/85">
              כל ניסיון למכור ללידים הקפואים, יוביל אותך לשחיקה עם יומן מלא בשיחות מכירה.
            </p>
            <p className="font-semibold text-white">
              זה רק עניין של זמן עד שהקריסה תגיע.
            </p>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

function Iceberg() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full stroke-glow">
      <defs>
        <linearGradient id="ice-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8faff" />
          <stop offset="100%" stopColor="#9fd9ec" />
        </linearGradient>
        <linearGradient id="ice-bot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5ee9ff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#0a3a4a" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="waterline" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5ee9ff" stopOpacity="0" />
          <stop offset="50%" stopColor="#5ee9ff" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#5ee9ff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* underwater glow */}
      <ellipse cx="200" cy="280" rx="180" ry="80" fill="#5ee9ff" opacity="0.08" />

      {/* top (above water) */}
      <path
        d="M150,160 L180,110 L210,140 L235,90 L255,150 L240,165 L220,160 L200,165 L180,160 Z"
        fill="url(#ice-top)"
        stroke="#fff"
        strokeOpacity="0.6"
        strokeWidth="1"
      />

      {/* waterline */}
      <line x1="40" y1="170" x2="360" y2="170" stroke="url(#waterline)" strokeWidth="1.5" />

      {/* bottom (underwater - much larger) */}
      <path
        d="M120,170 L180,160 L240,165 L260,170 L290,250 L260,330 L210,360 L160,355 L110,310 L90,240 Z"
        fill="url(#ice-bot)"
        stroke="#5ee9ff"
        strokeOpacity="0.35"
        strokeWidth="1"
      />

      {/* labels */}
      <text x="200" y="100" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700" letterSpacing="3">
        בשלים
      </text>
      <text x="200" y="280" textAnchor="middle" fill="#bfeaf6" fontSize="14" fontWeight="700" letterSpacing="3" opacity="0.85">
        קפואים
      </text>
    </svg>
  );
}
