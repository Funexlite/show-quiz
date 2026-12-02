import { DIFFICULTIES } from "../utils/scoring.js";

export default function HistoryPanel({ history, onClear }) {
  const best = Math.max(0, ...history.map((round) => round.score));
  const recent = history.slice(0, 10).reverse(); 

  return (
    <aside className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
      <div className="flex items-end justify-between">
        <h2 className="font-display text-xl">Scoreboard</h2>
        <p className="text-sm text-white/60">
          Best <b className="font-display text-lg text-bulb">{best.toLocaleString()}</b>
        </p>
      </div>

      {history.length === 0 ? (
        <p className="mt-6 text-sm text-white/60">Your rounds will show up here once you've played one.</p>
      ) : (
        <>
          {/* Bar chart with no library: each bar's height is that round's accuracy, colour = difficulty */}
          <div className="mt-5 flex h-24 items-end gap-1.5" role="img" aria-label="Accuracy of your last rounds">
            {recent.map((round) => (
              <div
                key={round.id}
                title={`${round.correct}/${round.total} correct · ${round.score} pts`}
                className={`flex-1 rounded-t ${DIFFICULTIES[round.difficulty]?.bg ?? "bg-hot"}`}
                style={{ height: `${Math.max(6, (round.correct / round.total) * 100)}%` }}
              />
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-x-3 text-xs text-white/60">
            {[...Object.values(DIFFICULTIES), { label: "Mixed", bg: "bg-hot" }].map(({ label, bg }) => (
              <span key={label} className="flex items-center gap-1">
                <span className={`size-2 rounded-full ${bg}`} /> {label}
              </span>
            ))}
          </div>

          <ul className="mt-5 flex flex-col gap-2 text-sm">
            {history.slice(0, 5).map((round) => (
              <li key={round.id} className="flex items-baseline justify-between gap-3">
                <span className="min-w-0 truncate text-white/70">
                  {new Date(round.date).toLocaleDateString("en", { month: "short", day: "numeric" })} · {round.category}
                </span>
                <span className="shrink-0 font-medium">
                  {round.correct}/{round.total} · {round.score.toLocaleString()}
                </span>
              </li>
            ))}
          </ul>

          <button
            onClick={() => window.confirm("Clear your score history?") && onClear()}
            className="mt-4 text-xs text-white/50 underline underline-offset-4 hover:text-white"
          >
            Clear history
          </button>
        </>
      )}
    </aside>
  );
}
