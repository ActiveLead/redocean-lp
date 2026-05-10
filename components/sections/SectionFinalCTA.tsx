"use client";
import { motion, useReducedMotion } from "framer-motion";
import SectionShell from "../SectionShell";
import CTAButton from "../CTAButton";
import Bubbles from "../decorations/Bubbles";

export default function SectionFinalCTA() {
  const reduce = useReducedMotion();
  return (
    <SectionShell id="cta" ariaLabel="קריאה לפעולה" className="relative py-32 sm:py-48">
      {/* horizon */}
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-abyss-950 via-deep-900 to-abyss-950" />
        <div className="absolute inset-x-0 top-1/2 h-[1px] bg-gradient-to-l from-transparent via-teal-glow/60 to-transparent shadow-[0_0_30px_rgba(94,233,255,0.5)]" />
        <div className="absolute inset-x-0 top-1/2 h-[40%] -translate-y-2 bg-gradient-to-b from-deep-700/50 via-deep-800/30 to-transparent" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[55%] h-72 w-72 rounded-full bg-teal-glow/15 blur-3xl animate-pulseGlow" />
        <Bubbles count={20} />
      </div>

      {/* sailing ship */}
      <motion.div
        aria-hidden
        initial={reduce ? false : { x: 60, opacity: 0 }}
        whileInView={{ x: 0, opacity: 0.85 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2"
      >
        <svg viewBox="0 0 300 200" className="h-32 w-72 sm:h-40 sm:w-96">
          <line x1="150" y1="40" x2="150" y2="140" stroke="#02060d" strokeWidth="2" />
          <path d="M150,55 Q105,100 150,135 Z" fill="#bfeaf6" opacity="0.92" />
          <path d="M150,60 Q195,100 150,135 Z" fill="#ffffff" opacity="0.78" />
          <path d="M115,140 L185,140 L170,165 L130,165 Z" fill="#02060d" stroke="#5ee9ff" strokeOpacity="0.5" />
        </svg>
      </motion.div>

      <div className="relative mx-auto max-w-4xl px-6 sm:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-balance text-4xl font-black leading-[1.05] text-white text-glow-strong sm:text-6xl md:text-7xl"
        >
          ההפלגה יוצאת בקרוב,
          <br />
          <span className="bg-gradient-to-l from-white via-cyan-100 to-teal-glow bg-clip-text text-transparent">
            אתה בפנים?
          </span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-12 flex flex-col items-center gap-6"
        >
          <CTAButton
            href="https://wa.me/972500000000?text=%D7%90%D7%A0%D7%99%20%D7%A8%D7%95%D7%A6%D7%94%20%D7%9C%D7%AA%D7%90%D7%9D%20%D7%A9%D7%99%D7%97%D7%AA%20%D7%92%D7%99%D7%9C%D7%95%D7%99"
            ariaLabel="לתיאום שיחת גילוי"
          >
            לתיאום שיחת גילוי
          </CTAButton>
          <p className="max-w-md text-pretty text-sm leading-relaxed text-white/60">
            בלי לחץ. בלי התחייבות.
            <br />
            רק לבדוק אם יש כאן מסלול ששווה לצאת אליו.
          </p>
        </motion.div>
      </div>
    </SectionShell>
  );
}
