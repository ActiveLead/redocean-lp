"use client";
import { motion, useReducedMotion } from "framer-motion";
import SectionShell from "../SectionShell";
import Eyebrow from "../Eyebrow";

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] },
  },
});

export default function Section02Storm() {
  const reduce = useReducedMotion();
  return (
    <SectionShell ariaLabel="התחזית — סערה" className="relative py-28 sm:py-40">
      {/* storm clouds */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-[40%] overflow-hidden">
        <motion.div
          animate={reduce ? undefined : { x: [0, -15, 0], opacity: [0.7, 0.95, 0.7] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-20 left-[-10%] h-72 w-[60%] rounded-full bg-gradient-to-b from-abyss-700 to-transparent blur-3xl"
        />
        <motion.div
          animate={reduce ? undefined : { x: [0, 12, 0], opacity: [0.7, 0.9, 0.7] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute -top-10 right-[-10%] h-72 w-[55%] rounded-full bg-gradient-to-b from-deep-800 to-transparent blur-3xl"
        />
        <div className="absolute top-10 left-[20%] h-60 w-[60%] rounded-full bg-gradient-to-b from-abyss-800 to-transparent blur-3xl opacity-50" />
      </div>

      {/* lightning — dramatic double-flash */}
      <div
        aria-hidden
        className="absolute left-[35%] top-0 h-[38%] w-[2px] bg-gradient-to-b from-white via-teal-glow/80 to-transparent opacity-0 animate-lightning"
      />
      <div
        aria-hidden
        className="absolute left-[35%] top-0 h-[38%] w-[10px] -translate-x-1 bg-gradient-to-b from-white/30 via-teal-glow/20 to-transparent blur-sm opacity-0 animate-lightning"
      />
      <div
        aria-hidden
        className="absolute right-[20%] top-0 h-[28%] w-[2px] bg-gradient-to-b from-white via-cyan-200/70 to-transparent opacity-0 animate-lightning"
        style={{ animationDelay: "4.5s", animationDuration: "13s" }}
      />
      <div
        aria-hidden
        className="absolute right-[20%] top-0 h-[28%] w-[10px] -translate-x-1 bg-gradient-to-b from-white/25 via-cyan-200/15 to-transparent blur-sm opacity-0 animate-lightning"
        style={{ animationDelay: "4.5s", animationDuration: "13s" }}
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

      {/* nautical map */}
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

        <motion.h2
          variants={fadeUp(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="mt-6 font-display text-3xl font-black leading-tight text-white text-glow sm:text-5xl md:text-6xl"
        >
          התחזית
          <br />
          <span className="text-white/70">סערה וחשש להצפה</span>
        </motion.h2>

        <div className="mx-auto mt-12 max-w-2xl space-y-5 text-pretty text-base leading-relaxed sm:text-lg">
          {([
            { text: <>הקלות ביצירת תוכן ובהפצה שלו הביאה להצפה ברשתות<br />שגרמה לקהל להיות סקפטי יותר מאי פעם.</>, cls: "text-white/75" },
            { text: <>הקהל כבר לא מאמין להבטחות שיווקיות ריקות<br />או ל&quot;מומחים&quot; שצצים כל שבוע מחדש.</>, cls: "text-white/75" },
            { text: <>השינוי הקיצוני הזה דורש גם מאיתנו<br />לקרוא את המפה ולנווט בהתאם.</>, cls: "text-white font-medium" },
          ] as const).map(({ text, cls }, i) => (
            <motion.p
              key={i}
              variants={fadeUp(0.25 + i * 0.16)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              className={cls}
            >
              {text}
            </motion.p>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
