"use client";
import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  id?: string;
  ariaLabel?: string;
};

export default function SectionShell({ children, className = "", id, ariaLabel }: Props) {
  const reduce = useReducedMotion();
  return (
    <motion.section
      id={id}
      aria-label={ariaLabel}
      initial={reduce ? false : { opacity: 0, y: 40, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className={`relative isolate overflow-hidden ${className}`}
    >
      {children}
    </motion.section>
  );
}
