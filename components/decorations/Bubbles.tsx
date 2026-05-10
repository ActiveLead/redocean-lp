"use client";
import { useMemo } from "react";

type Props = { count?: number; className?: string };

export default function Bubbles({ count = 22, className = "" }: Props) {
  const bubbles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => {
        const size = Math.round(2 + Math.random() * 10);
        const left = Math.random() * 100;
        const delay = Math.random() * 18;
        const duration = 14 + Math.random() * 18;
        const opacity = 0.25 + Math.random() * 0.5;
        return { i, size, left, delay, duration, opacity };
      }),
    [count]
  );

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {bubbles.map((b) => (
        <span
          key={b.i}
          className="absolute bottom-[-10vh] block rounded-full bg-white/30"
          style={{
            width: b.size,
            height: b.size,
            left: `${b.left}%`,
            opacity: b.opacity,
            boxShadow: "inset 0 0 4px rgba(255,255,255,0.6), 0 0 6px rgba(94,233,255,0.35)",
            animation: `rise ${b.duration}s linear ${b.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
