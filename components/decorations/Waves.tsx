"use client";

type Props = {
  className?: string;
  color?: string;
  opacity?: number;
};

export default function Waves({
  className = "",
  color = "#5ee9ff",
  opacity = 0.18,
}: Props) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`block w-full ${className}`}
    >
      <defs>
        <linearGradient id="waveGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={opacity} />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0,60 C240,120 480,0 720,60 C960,120 1200,0 1440,60 L1440,120 L0,120 Z"
        fill="url(#waveGrad)"
      />
      <path
        d="M0,80 C240,40 480,120 720,80 C960,40 1200,120 1440,80 L1440,120 L0,120 Z"
        fill={color}
        fillOpacity={opacity * 0.55}
      />
    </svg>
  );
}
