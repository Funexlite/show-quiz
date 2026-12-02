export default function TimerBar({ left, total }) {
  const percent = (left / total) * 100;
  const color = percent > 50 ? "bg-go" : percent > 25 ? "bg-bulb" : "bg-stop";

  return (
    <div className="flex items-center gap-3">
      <div
        role="progressbar"
        aria-label="Time left"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={Math.ceil(left)}
        className="relative h-4 flex-1 rounded-full bg-white/10"
      >
        <div className={`h-full rounded-full transition-colors ${color}`} style={{ width: `${percent}%` }} />
        <span
          className="absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_4px_var(--color-bulb)]"
          style={{ left: `${percent}%` }}
        />
      </div>
      <span className="w-9 text-right font-display text-2xl tabular-nums">{Math.ceil(left)}</span>
    </div>
  );
}
