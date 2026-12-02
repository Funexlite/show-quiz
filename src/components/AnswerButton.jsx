// The state is worked out by the parent, this just displays it.
const STYLES = {
  idle: "bg-white/10 ring-white/20 hover:bg-white/20",
  correct: "bg-go text-stage ring-go",
  wrong: "bg-stop text-stage ring-stop",
  dim: "bg-white/5 ring-white/10 opacity-50",
};

export default function AnswerButton({ letter, text, state, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={state !== "idle"}
      className={`flex items-center gap-3 rounded-2xl p-4 text-left text-lg font-medium ring-2 transition ${STYLES[state]}`}
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-bulb font-display text-stage">{letter}</span>
      <span className="flex-1">{text}</span>
      {state === "correct" && <span aria-label="Correct">✓</span>}
      {state === "wrong" && <span aria-label="Wrong">✗</span>}
    </button>
  );
}
