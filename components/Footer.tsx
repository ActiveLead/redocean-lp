export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-6 text-center sm:px-8">
        <div className="font-display text-lg text-white/80 text-glow">שיווק באוקיינוס הכחול</div>
        <p className="max-w-md text-xs leading-relaxed text-white/40">
          סוכנות שיווק אסטרטגית · מודל שיווקי רזה · אחריות מלאה להחזר ההשקעה בחודש הראשון.
        </p>
        <p className="text-[11px] text-white/30">© {new Date().getFullYear()} כל הזכויות שמורות</p>
      </div>
    </footer>
  );
}
