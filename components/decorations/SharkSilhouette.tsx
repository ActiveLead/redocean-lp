"use client";

export default function SharkSilhouette({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 600 200"
      className={className}
      style={{ transform: flip ? "scaleX(-1)" : undefined }}
    >
      <defs>
        <linearGradient id="sharkBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a1c3a" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#02060d" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <path
        fill="url(#sharkBody)"
        d="M40,110 C90,80 160,70 230,80 C290,55 360,55 410,80 C470,72 520,82 565,108 C540,116 510,120 470,120 L455,135 L440,120 C410,128 380,128 350,124 L350,150 L335,124 C300,128 260,128 220,124 C170,140 110,140 60,128 C45,124 38,118 40,110 Z"
      />
      <path
        fill="#02060d"
        d="M250,90 L260,70 L270,90 Z M295,72 L308,52 L320,72 Z"
        opacity="0.95"
      />
      <circle cx="455" cy="92" r="2.4" fill="#5ee9ff" opacity="0.85" />
    </svg>
  );
}
