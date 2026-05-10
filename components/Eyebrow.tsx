type Props = { children: React.ReactNode; tone?: "cyan" | "red" | "gold" };

export default function Eyebrow({ children, tone = "cyan" }: Props) {
  const styles = {
    cyan: "border-teal-glow/30 text-teal-glow shadow-[0_0_20px_-5px_rgba(94,233,255,0.5)]",
    red: "border-sang-500/40 text-sang-400 shadow-[0_0_20px_-5px_rgba(255,50,50,0.4)]",
    gold: "border-amber-300/40 text-amber-200 shadow-[0_0_20px_-5px_rgba(245,200,90,0.45)]",
  }[tone];
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border bg-white/[0.02] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] backdrop-blur-md ${styles}`}
    >
      <span className="block h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
      {children}
    </span>
  );
}
