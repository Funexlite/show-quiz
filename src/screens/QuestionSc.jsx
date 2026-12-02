import { useEffect, useEffectEvent } from "react";
import { useCountdown } from "../hooks/useCountdown.js";
import { DIFFICULTIES, pointsFor, summarize } from "../utils/scoring.js";
import AnswerButton from "../components/AnswerButton.jsx";
import Marquee from "../components/Marquee.jsx";
import TimerBar from "../components/TimerBar.jsx";

const LETTERS = "ABCD";

// Used for BOTH the "question" and "reveal" statuses: the layout is the same, only the details change
function QuestionSc({ state, dispatch, onFinish }) {
  const { questions, index, answers, status } = state;
  const question = questions[index];
  const answer = answers[index]; // undefined until this question has been answered
  const revealed = status === "reveal";
  const isLast = index === questions.length - 1;
  const difficulty = DIFFICULTIES[question.difficulty];

  // The clock only runs in "question". When we move to "reveal" it freezes.
  const left = useCountdown(difficulty.seconds, !revealed, () => dispatch({ type: "TIMEOUT" }));

  // The state machine ignores ANSWER unless we're in "question"
  const pick = (choice) => dispatch({ type: "ANSWER", choice, timeLeft: left });

  const next = () => {
    if (isLast) onFinish(summarize(questions, answers)); // save to history before the results appear
    dispatch({ type: "NEXT" });
  };

  // Press A, B, C or D to answer. The Effect Event always reads the latest question, clock and status,
  // so the listener is added once and never goes stale.
  const onKey = useEffectEvent((e) => {
    const i = LETTERS.indexOf(e.key.toUpperCase());
    if (!revealed && e.key.length === 1 && i >= 0 && question.choices[i]) pick(question.choices[i]);
  });
  useEffect(() => {
    const handler = (e) => onKey(e);
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // How should each choice look right now?
  const stateOf = (choice) =>
    !revealed ? "idle" : choice === question.answer ? "correct" : choice === answer.choice ? "wrong" : "dim";

  const points = answer ? pointsFor(question, answer) : 0;
  const verdict = !answer ? "" : answer.choice === null ? "Time's up!" : points ? "Correct!" : "Not quite.";

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5 pt-6">
      <div className="flex items-center justify-between gap-4">
        {/* One lamp per question: grey = coming up, yellow = now, green/red = result */}
        <ol className="flex flex-wrap gap-1.5" aria-label={`Question ${index + 1} of ${questions.length}`}>
          {questions.map((_, i) => (
            <li
              key={i}
              className={`size-3 rounded-full ${
                i < answers.length ? (pointsFor(questions[i], answers[i]) ? "bg-go" : "bg-stop") : i === index ? "bg-bulb" : "bg-white/20"
              }`}
            />
          ))}
        </ol>
        <div className="flex items-center gap-4">
          <p className="font-display text-xl">{summarize(questions, answers).score.toLocaleString()} pts</p>
          <button
            onClick={() => window.confirm("Quit this round? Your progress won't be saved.") && dispatch({ type: "QUIT" })}
            className="text-sm text-white/60 underline underline-offset-4 hover:text-white"
          >
            Quit
          </button>
        </div>
      </div>

      <TimerBar left={left} total={difficulty.seconds} />

      <Marquee>
        <div className="mb-4 flex flex-wrap items-center gap-2 text-sm">
          <span className="rounded-full bg-white/10 px-3 py-1">{question.category}</span>
          <span className={`rounded-full px-3 py-1 font-semibold text-stage ${difficulty.bg}`}>
            {difficulty.label} ×{difficulty.multiplier}
          </span>
        </div>
        <h1 className="text-2xl font-medium leading-snug sm:text-3xl">{question.text}</h1>
      </Marquee>

      <div className="grid gap-3 sm:grid-cols-2">
        {question.choices.map((choice, i) => (
          <AnswerButton key={choice} letter={LETTERS[i]} text={choice} state={stateOf(choice)} onClick={() => pick(choice)} />
        ))}
      </div>

      {revealed && (
        <div className="flex items-center justify-between gap-4" aria-live="polite">
          <p className="text-xl font-semibold">
            {verdict} {points > 0 && <span className="text-bulb">+{points}</span>}
          </p>
          <button autoFocus onClick={next} className="rounded-2xl bg-hot px-6 py-3 font-display text-lg text-stage">
            {isLast ? "See results" : "Next"} →
          </button>
        </div>
      )}
    </div>
  );
}

export default QuestionSc
