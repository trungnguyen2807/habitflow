export default function CalendarGrid({ compact = false }) {
  const today = new Date().getDate();
  const days = Array.from({ length: 35 }, (_, index) => index - 2);
  const completed = [];
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-lg font-bold">This month</h3>
        <span className="text-xs font-bold text-ink/35">July 2026</span>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-ink/30">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <div className={`mt-2 grid grid-cols-7 ${compact ? "gap-1" : "gap-2"}`}>
        {days.map((day, index) => (
          <div
            key={index}
            className={`grid aspect-square place-items-center rounded-lg text-[11px] font-bold ${day < 1 || day > 31 ? "text-transparent" : completed.includes(day) ? "bg-sage-500 text-white" : day === today ? "ring-2 ring-coral text-coral" : "text-ink/45"}`}
          >
            {day > 0 && day <= 31 ? day : ""}
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-4 text-[10px] font-semibold text-ink/40">
        <span className="flex items-center gap-1.5">
          <i className="size-2 rounded-full bg-sage-500" />
          Completed
        </span>
        <span className="flex items-center gap-1.5">
          <i className="size-2 rounded-full ring-1 ring-coral" />
          Today
        </span>
      </div>
    </div>
  );
}
