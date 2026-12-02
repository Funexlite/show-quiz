import { pointsFor, summarize } from "../utils/scoring.js";
import Marquee from "../components/Marquee.jsx";

// [minimum accuracy, title]: the first row that fits wins
const GRADES = [[1, "Perfect round!"], [0.8, "Quiz champion"], [0.5, "Solid showing"], [0, "Warm-up round"]];

export default function ResultsSc({ state, dispatch, history }) {
  const { questions, answers } = state;
  const { score, correct, total } = summarize(questions, answers);
  const [, grade] = GRADES.find(([min]) => correct / total >= min);

  // history[0] is this round so compare against the rest
  const previousBest = Math.max(0, ...history.slice(1).map((round) => round.score));
  const isBest = history.length > 1 && score > previousBest;

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 pt-8">
      <Marquee className="text-center">
        <p className="font-display text-xl text-hot">{grade}</p>
        <p className="mt-2 font-display text-7xl text-bulb sm:text-8xl">{score.toLocaleString()}</p>
        <p className="text-white/60">
          points · {correct} of {total} correct
        </p>
        {isBest && (
          <p className="mx-auto mt-4 w-fit rounded-full bg-bulb px-4 py-1 text-sm font-bold text-stage">New personal best!</p>
        )}
      </Marquee>

      <div className="flex flex-wrap justify-center gap-3">
        <button onClick={() => dispatch({ type: "AGAIN" })} className="rounded-2xl bg-hot px-6 py-3 font-display text-lg text-stage">
          Play again
        </button>
        <button onClick={() => dispatch({ type: "MENU" })} className="rounded-2xl px-6 py-3 ring-2 ring-white/30 hover:bg-white/10">
          Change settings
        </button>
      </div>

      <section>
        <h2 className="mb-3 font-display text-xl">Round review</h2>
        <ol className="divide-y divide-white/10 rounded-2xl bg-white/5 ring-1 ring-white/10">
          {questions.map((question, i) => {
            const answer = answers[i];
            const points = pointsFor(question, answer);
            return (
              <li key={i} className="flex gap-3 p-4">
                <span className={`mt-0.5 font-bold ${points ? "text-go" : "text-stop"}`} aria-label={points ? "Correct" : "Wrong"}>
                  {points ? "✓" : "✗"}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{question.text}</p>
                  <p className="mt-1 text-sm text-white/60">
                    {points
                      ? question.answer
                      : `${answer.choice === null ? "No answer" : `You said ${answer.choice}`} · Answer: ${question.answer}`}
                  </p>
                </div>
                <span className="shrink-0 font-medium">{points ? `+${points}` : "0"}</span>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
