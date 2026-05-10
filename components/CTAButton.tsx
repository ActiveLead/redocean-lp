"use client";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  size?: "md" | "lg";
  className?: string;
  ariaLabel?: string;
};

export default function CTAButton({
  children,
  href = "#cta",
  size = "lg",
  className = "",
  ariaLabel,
}: Props) {
  const padding = size === "lg" ? "px-10 py-5 text-lg" : "px-7 py-3.5 text-base";
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className={`group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full font-semibold tracking-wide text-abyss-950 ${padding} ${className}`}
    >
      <span className="absolute inset-0 rounded-full bg-gradient-to-l from-white via-cyan-100 to-teal-glow shadow-[0_0_60px_-10px_rgba(94,233,255,0.7),0_0_25px_-5px_rgba(94,233,255,0.6)]" />
      <span className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-l from-teal-glow via-white to-cyan-100" />
      {/* ripple ring on hover */}
      <span className="pointer-events-none absolute inset-0 rounded-full">
        <span className="absolute inset-0 rounded-full border border-white/40 opacity-0 group-hover:opacity-100 group-hover:animate-ripple" />
        <span
          className="absolute inset-0 rounded-full border border-white/30 opacity-0 group-hover:opacity-100 group-hover:animate-ripple"
          style={{ animationDelay: "0.4s" }}
        />
      </span>
      <span className="relative">{children}</span>
      <svg
        viewBox="0 0 24 24"
        className="relative h-5 w-5 transition-transform duration-500 group-hover:-translate-x-1"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
      >
        <path d="M14 6L8 12L14 18" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
