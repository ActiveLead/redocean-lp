"use client";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="relative border-t border-white/[0.06] py-12"
    >
      {/* top glow line */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-teal-glow/30 to-transparent" />

      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-6 text-center sm:px-8">
        <div className="font-display text-lg font-bold text-white/85 text-glow tracking-wide">
          שיווק באוקיינוס הכחול
        </div>
        <div className="h-px w-12 bg-gradient-to-l from-transparent via-teal-glow/50 to-transparent" />
        <p className="max-w-sm text-xs leading-relaxed text-white/40">
          סוכנות שיווק אסטרטגית · מודל שיווקי רזה
          <br />
          אחריות מלאה להחזר ההשקעה בחודש הראשון.
        </p>
        <p className="text-[11px] text-white/25">© {new Date().getFullYear()} כל הזכויות שמורות</p>
      </div>
    </motion.footer>
  );
}
