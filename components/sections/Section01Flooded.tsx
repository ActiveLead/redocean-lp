"use client";
import { motion, useReducedMotion } from "framer-motion";
import SectionShell from "../SectionShell";
import Eyebrow from "../Eyebrow";
import Bubbles from "../decorations/Bubbles";
import Waves from "../decorations/Waves";

export default function Section01Flooded() {
  const reduce = useReducedMotion();
  return (
    <SectionShell
      ariaLabel="הספינה טובעת בלידים"
      className="relative py-28 sm:py-40"
    >
      <Bubbles count={14} className="opacity-50" />

      {/* rising water */}
      <motion.div
        aria-hidden
        initial={{ y: "60%" }}
        whileInView={{ y: "30%" }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 2.2, ease: "easeOut" }}
        className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-deep-700/40 via-deep-800/20 to-transparent"
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Eyebrow>תחנה 01 · ההצפה</Eyebrow>
          <motion.h2
            initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.2, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-balance text-3xl font-black leading-tight text-white text-glow sm:text-5xl md:text-6xl"
          >
            הספינה טובעת בלידים
            <br />
            <span className="text-white/70">
              אבל כמות העסקאות לא שווה את ההרפתקה
            </span>
          </motion.h2>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={{ y: -6, scale: 1.015 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            className="relative mx-auto w-full max-w-xl"
          >
            <FakeAdCard />
          </motion.div>

          <div className="space-y-6 text-pretty text-base leading-relaxed text-white/80 sm:text-lg">
            {[
              <>היום, כל אחד יכול לייצר תוכן בעזרת AI.</>,
              <>
                וכל אחד יכול ללחוץ על כפתור ה־
                <span className="rounded-md bg-[#1877F2]/30 px-2 py-0.5 font-semibold text-white">
                  Boost
                </span>{" "}
                הכחול,
                <br />
                להגדיר תקציב פרסום ולהפיץ את התוכן להמונים.
              </>,
              <span className="text-white/55">
                התוצאה: שוק מוצף, לידים זולים, ועסקאות שלא מצדיקות את הדלק.
              </span>,
            ].map((content, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, delay: 0.2 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
              >
                {content}
              </motion.p>
            ))}
          </div>
        </div>
      </div>

      <Waves className="absolute inset-x-0 bottom-0 h-24 -z-0" />
    </SectionShell>
  );
}

function FakeAdCard() {
  return (
    <div className="glass-strong relative rounded-2xl p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-deep-500 to-teal-deep" />
        <div className="flex-1 text-right">
          <div className="text-sm font-semibold text-white">העסק שלך</div>
          <div className="text-[11px] text-white/50">ממומן · 2 דק׳ · 🌐</div>
        </div>
        <button
          aria-label="Boost post"
          className="rounded-md bg-[#1877F2] px-3 py-1.5 text-xs font-semibold text-white shadow-[0_0_30px_-5px_rgba(24,119,242,0.7)]"
        >
          Boost post
        </button>
      </div>
      <p className="mt-4 text-right text-sm leading-relaxed text-white/85">
        עוד הבטחה שיווקית. עוד וידאו. עוד מומחה. עוד תוצאות מטורפות.
        בעצם — בדיוק כמו כולם.
      </p>
      <div className="mt-4 aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-abyss-800 via-deep-800 to-abyss-900">
        <div className="flex h-full items-center justify-center">
          <div className="text-center">
            <div className="text-[10px] uppercase tracking-[0.3em] text-white/40">
              AI Generated
            </div>
            <div className="mt-1 font-display text-2xl text-white/80">
              עוד אותו הדבר
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-[11px] text-white/55">
        <Stat label="הגעה" value="1.2M" />
        <Stat label="קליקים" value="48,210" />
        <Stat label="עסקאות" value="3" tone="warn" />
      </div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div className="h-full w-[78%] bg-gradient-to-l from-teal-glow to-[#1877F2] animate-[shimmer_6s_linear_infinite] bg-[length:200%_100%]" />
      </div>
    </div>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone?: "warn" }) {
  return (
    <div
      className={`rounded-md border border-white/10 bg-white/[0.03] px-2 py-1.5 text-center ${
        tone === "warn" ? "border-sang-500/40 text-sang-400" : ""
      }`}
    >
      <div className="text-sm font-bold">{value}</div>
      <div className="text-[10px] uppercase tracking-wider opacity-70">{label}</div>
    </div>
  );
}
