"use client";

export default function LightBeams({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className="absolute -top-1/3 left-[10%] h-[140%] w-[18%] rotate-12 bg-gradient-to-b from-teal-glow/15 via-teal-glow/5 to-transparent blur-2xl animate-flicker"
      />
      <div
        className="absolute -top-1/3 left-[40%] h-[140%] w-[10%] rotate-6 bg-gradient-to-b from-cyan-200/10 via-cyan-200/5 to-transparent blur-3xl animate-flicker"
        style={{ animationDelay: "1.4s" }}
      />
      <div
        className="absolute -top-1/3 left-[70%] h-[140%] w-[14%] -rotate-6 bg-gradient-to-b from-teal-glow/10 via-teal-glow/3 to-transparent blur-2xl animate-flicker"
        style={{ animationDelay: "2.6s" }}
      />
    </div>
  );
}
