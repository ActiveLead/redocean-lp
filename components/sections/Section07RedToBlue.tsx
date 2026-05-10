"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import SectionShell from "../SectionShell";
import Eyebrow from "../Eyebrow";
import Bubbles from "../decorations/Bubbles";
import SharkSilhouette from "../decorations/SharkSilhouette";

export default function Section07RedToBlue() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // 0 → red, 1 → blue
  const redOpacity = useTransform(scrollYProgress, [0.15, 0.55, 0.85], [0.95, 0.6, 0]);
  const blueOpacity = useTransform(scrollYProgress, [0.15, 0.55, 0.85], [0, 0.4, 0.95]);
  const wavesShift = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const sharkX = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);

  return (
    <SectionShell ariaLabel="המעבר מאוקיינוס אדום לאוקיינוס כחול" className="relative py-28 sm:py-44">
      <div ref={ref} className="relative">
        {/* dual ocean backdrop, RTL: right=red (start), left=blue (destination) */}
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden rounded-[40px]">
          {/* red ocean - right half */}
          <motion.div
            style={reduce ? undefined : { opacity: redOpacity }}
            className="absolute inset-y-0 right-0 w-1/2"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#3a0606] via-[#7a0e0e]/70 to-abyss-950" />
            <div className="absolute inset-0 caustics" style={{ filter: "hue-rotate(-160deg) saturate(1.4)" }} />
            <motion.div
              style={reduce ? undefined : { x: sharkX }}
              className="absolute inset-0"
            >
              <SharkSilhouette className="absolute top-[20%] right-[5%] w-[55%] opacity-60" />
              <SharkSilhouette flip className="absolute top-[55%] right-[30%] w-[40%] opacity-40" />
              <SharkSilhouette className="absolute top-[75%] right-[10%] w-[35%] opacity-35" />
            </motion.div>
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,20,20,0.35),_transparent_60%)] mix-blend-screen" />
          </motion.div>

          {/* blue ocean - left half */}
          <motion.div
            style={reduce ? undefined : { opacity: blueOpacity }}
            className="absolute inset-y-0 left-0 w-1/2"
          >
            <div className="absolute inset-0 bg-gradient-to-bl from-deep-700/70 via-deep-800 to-abyss-950" />
            <div className="absolute inset-0 caustics" />
            <Bubbles count={16} />
            {/* treasure trail */}
            <svg viewBox="0 0 400 600" className="absolute inset-0 h-full w-full opacity-50" preserveAspectRatio="none">
              <path
                d="M380,40 C300,140 220,180 180,300 C150,400 120,500 20,560"
                stroke="#5ee9ff"
                strokeWidth="1.5"
                strokeDasharray="4 8"
                fill="none"
                className="animate-[shimmer_8s_linear_infinite]"
              />
            </svg>
          </motion.div>

          {/* central transition mist */}
          <motion.div
            style={reduce ? undefined : { x: wavesShift }}
            className="absolute inset-y-0 left-1/2 w-[20%] -translate-x-1/2 bg-gradient-to-l from-sang-700/30 via-deep-800/60 to-deep-700/30 blur-3xl"
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 sm:px-8 py-16">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>תחנה 07 · המעבר</Eyebrow>
            <h2 className="mt-6 font-display text-balance text-3xl font-black leading-tight text-white text-glow sm:text-5xl md:text-6xl">
              המעבר מאוקיינוס{" "}
              <span className="bg-gradient-to-l from-sang-400 to-sang-700 bg-clip-text text-transparent">אדום</span>{" "}
              מלא במתחרים
              <br />
              לאוקיינוס{" "}
              <span className="bg-gradient-to-l from-teal-glow via-cyan-100 to-white bg-clip-text text-transparent">כחול</span>{" "}
              שבו אתה האופציה היחידה ללקוחות
            </h2>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ y: -5, scale: 1.02 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, delay: 0.1 }}
              className="glass relative overflow-hidden rounded-2xl border-sang-500/20 p-8 cursor-default"
            >
              <div className="text-xs uppercase tracking-[0.3em] text-sang-400">אוקיינוס אדום</div>
              <div className="mt-2 font-display text-2xl font-bold text-white">השוק כמו שהוא היום</div>
              <p className="mt-4 text-pretty text-base leading-relaxed text-white/80">
                שוק מוצף שבו כולם נראים אותו דבר
                <br />
                ומדברים את אותם מסרים.
              </p>
              <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-sang-500/20 blur-3xl" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ y: -5, scale: 1.02 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, delay: 0.25 }}
              className="glass-strong relative overflow-hidden rounded-2xl p-8 cursor-default"
            >
              <div className="text-xs uppercase tracking-[0.3em] text-teal-glow">אוקיינוס כחול</div>
              <div className="mt-2 font-display text-2xl font-bold text-white">המקום שאליו אנחנו לוקחים אותך</div>
              <p className="mt-4 text-pretty text-base leading-relaxed text-white/85">
                הצעת ערך אמיתית שבה המתחרים שלכם
                <br />
                לא יכולים להתחרות.
              </p>
              <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-teal-glow/20 blur-3xl" />
            </motion.div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
