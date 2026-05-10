"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Bubbles from "./decorations/Bubbles";
import LightBeams from "./decorations/LightBeams";
import Grain from "./decorations/Grain";
import SunkenShip from "./decorations/SunkenShip";
import SharkSilhouette from "./decorations/SharkSilhouette";
import CTAButton from "./CTAButton";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const shipY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const shipScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const beamsY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section
      ref={ref}
      aria-label="פתיחה — שיווק באוקיינוס הכחול"
      className="relative min-h-[100svh] w-full overflow-hidden vignette"
    >
      {/* deep gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-abyss-900 via-deep-900 to-abyss-950" />
      <div className="absolute inset-0 caustics opacity-70" />

      {/* light beams parallax */}
      <motion.div style={reduce ? undefined : { y: beamsY }} className="absolute inset-0">
        <LightBeams />
      </motion.div>

      {/* sharks crossing */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <SharkSilhouette
          className="absolute top-[28%] right-[-30%] w-[40vw] min-w-[260px] max-w-[640px] opacity-40 animate-sweep"
        />
        <SharkSilhouette
          flip
          className="absolute top-[58%] left-[-30%] w-[30vw] min-w-[200px] max-w-[480px] opacity-25 animate-sweep"
          // @ts-expect-error inline
          style={{ animationDelay: "8s", animationDuration: "32s" }}
        />
      </div>

      {/* sunken ship parallax */}
      <motion.div
        aria-hidden
        style={reduce ? undefined : { y: shipY, scale: shipScale }}
        className="absolute inset-x-0 bottom-0 mx-auto flex justify-center"
      >
        <SunkenShip className="h-[60vh] w-[140vw] max-w-none opacity-80 mask-fade-y" />
      </motion.div>

      <Bubbles count={26} />
      <Grain />

      {/* content */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col items-center justify-center px-6 pb-28 pt-32 text-center sm:px-8">
        <motion.div
          style={reduce ? undefined : { y: titleY }}
          className="flex flex-col items-center gap-6"
        >
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="inline-flex items-center gap-2 rounded-full border border-teal-glow/25 bg-white/[0.03] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.3em] text-teal-glow shadow-[0_0_30px_-8px_rgba(94,233,255,0.6)] backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-glow" />
            מסע שיווקי תת־ימי
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 28, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
            className="font-display text-balance text-[14vw] font-black leading-[0.95] tracking-tight text-white text-glow-strong sm:text-7xl md:text-8xl lg:text-[7.5rem]"
          >
            שיווק
            <br />
            <span className="bg-gradient-to-l from-white via-cyan-100 to-teal-glow bg-clip-text text-transparent">
              באוקיינוס הכחול
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.7 }}
            className="max-w-2xl text-balance text-base font-light leading-relaxed text-white/80 sm:text-lg md:text-xl"
          >
            איך לשים יד על השלל בשוק הישראלי הקטן שמוצף בכרישים
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-6 flex flex-col items-center gap-4 sm:flex-row"
          >
            <CTAButton href="#cta" ariaLabel="צלול פנימה — לתיאום שיחת גילוי">
              צלול פנימה
            </CTAButton>
            <span className="text-xs uppercase tracking-[0.3em] text-white/40">
              10 תחנות במסע
            </span>
          </motion.div>
        </motion.div>

        {/* scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          aria-hidden
        >
          <div className="flex flex-col items-center gap-2 text-white/40">
            <span className="text-[10px] uppercase tracking-[0.4em]">גלילה</span>
            <span className="relative h-10 w-[1px] overflow-hidden bg-white/20">
              <span className="absolute inset-x-0 top-0 h-3 animate-[floaty_2.4s_ease-in-out_infinite] bg-teal-glow" />
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
