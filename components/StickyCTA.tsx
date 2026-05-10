"use client";
import { useEffect, useState } from "react";

export default function StickyCTA() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden={!show}
      className={`pointer-events-none fixed inset-x-0 bottom-0 z-50 px-4 pb-[calc(env(safe-area-inset-bottom)+12px)] transition-all duration-500 sm:hidden ${
        show ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
    >
      <a
        href="#cta"
        aria-label="לתיאום שיחת גילוי"
        className="pointer-events-auto group relative mx-auto flex max-w-md items-center justify-center gap-3 overflow-hidden rounded-full px-6 py-4 text-sm font-bold text-abyss-950"
      >
        <span className="absolute inset-0 rounded-full bg-gradient-to-l from-white via-cyan-100 to-teal-glow shadow-[0_15px_40px_-10px_rgba(94,233,255,0.7),0_0_25px_-5px_rgba(94,233,255,0.6)]" />
        <span className="relative flex items-center gap-2">
          לתיאום שיחת גילוי
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4">
            <path d="M14 6L8 12L14 18" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </a>
    </div>
  );
}
