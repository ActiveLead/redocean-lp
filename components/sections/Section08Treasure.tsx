"use client";
import { motion, useReducedMotion } from "framer-motion";
import SectionShell from "../SectionShell";
import Eyebrow from "../Eyebrow";

export default function Section08Treasure() {
  const reduce = useReducedMotion();
  return (
    <SectionShell ariaLabel="ההצעה — האוצר" className="relative py-28 sm:py-40">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_rgba(245,200,90,0.1),_transparent_50%)]" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow tone="gold">תחנה 08 · ההצעה</Eyebrow>
            <motion.h2
              initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.2, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display text-3xl font-black leading-tight text-white text-glow sm:text-5xl md:text-6xl"
            >
              ההצעה
              <br />
              <span className="text-white/70">מוכן לשים יד על השלל?</span>
            </motion.h2>
            <div className="mt-8 space-y-5 text-pretty text-base leading-relaxed text-white/80 sm:text-lg">
              {[
                <>
                  הכסף הוא לא העיקר…
                  <br />
                  העיקר הוא לייצר מודל שיווקי רזה
                  <br />
                  שלא משעבד אתכם,
                  <br />
                  ומאפשר לכם להרוויח טוב
                  <br />
                  גם בלי להיות סביב העבודה כל היום.
                </>,
                <span className="font-display text-2xl font-bold text-white text-glow sm:text-3xl">
                  איכות החיים שלכם —
                  <br />
                  <span className="bg-gradient-to-l from-amber-200 via-amber-100 to-white bg-clip-text text-transparent">
                    זה האוצר האמיתי.
                  </span>
                </span>,
              ].map((content, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.9, delay: 0.25 + i * 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  {content}
                </motion.p>
              ))}
            </div>
          </div>

          <motion.div
            animate={reduce ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative mx-auto aspect-square w-full max-w-md"
          >
            <TreasureChest />
          </motion.div>
        </div>
      </div>
    </SectionShell>
  );
}

function TreasureChest() {
  return (
    <div className="relative h-full w-full">
      {/* glow */}
      <div className="absolute inset-0 animate-pulseGlow rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(245,200,90,0.35),_transparent_60%)] blur-2xl" />

      {/* light rays */}
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full opacity-70 mix-blend-screen">
        <defs>
          <linearGradient id="ray" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#f5c85a" stopOpacity="0" />
            <stop offset="100%" stopColor="#fff4cf" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        {Array.from({ length: 7 }).map((_, i) => {
          const angle = -50 + i * 15;
          return (
            <g key={i} transform={`translate(200 240) rotate(${angle})`}>
              <path d="M-6,0 L0,-220 L6,0 Z" fill="url(#ray)" />
            </g>
          );
        })}
      </svg>

      <svg viewBox="0 0 400 400" className="relative h-full w-full">
        <defs>
          <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a2410" />
            <stop offset="100%" stopColor="#1a0f06" />
          </linearGradient>
          <linearGradient id="goldRim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5d479" />
            <stop offset="100%" stopColor="#a07a1f" />
          </linearGradient>
          <radialGradient id="innerGlow" cx="50%" cy="20%" r="60%">
            <stop offset="0%" stopColor="#fff4cf" stopOpacity="1" />
            <stop offset="60%" stopColor="#f5c85a" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#a07a1f" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* lid (open) */}
        <g transform="translate(200 215) rotate(-18) translate(-200 -215)">
          <path
            d="M100,180 Q200,110 300,180 L300,220 L100,220 Z"
            fill="url(#wood)"
            stroke="url(#goldRim)"
            strokeWidth="3"
          />
          <rect x="100" y="216" width="200" height="6" fill="url(#goldRim)" />
        </g>

        {/* inner glow */}
        <ellipse cx="200" cy="260" rx="110" ry="40" fill="url(#innerGlow)" />

        {/* chest body */}
        <rect
          x="100"
          y="240"
          width="200"
          height="110"
          rx="6"
          fill="url(#wood)"
          stroke="url(#goldRim)"
          strokeWidth="3"
        />
        <rect x="100" y="240" width="200" height="6" fill="url(#goldRim)" />
        <rect x="100" y="344" width="200" height="6" fill="url(#goldRim)" />
        <rect x="190" y="280" width="20" height="34" rx="2" fill="url(#goldRim)" />
        <circle cx="200" cy="294" r="4" fill="#1a0f06" />

        {/* coins */}
        {[
          [160, 240, 8],
          [200, 232, 9],
          [240, 240, 8],
          [180, 252, 7],
          [220, 252, 7],
          [150, 250, 6],
          [250, 250, 6],
        ].map(([cx, cy, r], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill="#f5d479"
            stroke="#a07a1f"
            strokeWidth="1"
            className="animate-pulseGlow"
            style={{ animationDelay: `${i * 0.3}s` }}
          />
        ))}
      </svg>
    </div>
  );
}
