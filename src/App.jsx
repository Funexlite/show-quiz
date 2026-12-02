import { useHistory } from "./hooks/useHistory.js";
import { useQuiz } from "./hooks/useQuiz.js";
import ErrorSc from "./screens/ErrorSc.jsx";
import LoadingSc from "./screens/LoadingSc.jsx";
import MenuSc from "./screens/MenuSc.jsx";
import QuestionSc from "./screens/QuestionSc.jsx";
import ResultsSc from "./screens/ResultsSc.jsx";

function App() {

  const [state, dispatch] = useQuiz();
  const { history, add, clear } = useHistory();
  const { status, settings, questions, error } = state;

  // Called by the last question's "See results" button, in the same click that moves to "finished"
  const saveRound = ({ score, correct, total }) =>
    add({
      id: crypto.randomUUID(),
      date: Date.now(),
      score,
      correct,
      total,
      difficulty: settings.difficulty || "any",
      category: settings.category ? questions[0].category : "Mixed",
    });

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
      {/* Exactly one screen per status. The state machine decides which one is on stage. */}
      {status === "menu" && <MenuSc settings={settings} dispatch={dispatch} history={history} onClearHistory={clear} />}
      {status === "loading" && <LoadingSc dispatch={dispatch} />}
      {(status === "question" || status === "reveal") && (
        // key={index} gives every question a brand-new screen, so the timer restarts cleanly
        <QuestionSc key={state.index} state={state} dispatch={dispatch} onFinish={saveRound} />
      )}
      {status === "finished" && <ResultsSc state={state} dispatch={dispatch} history={history} />}
      {status === "error" && <ErrorSc code={error} dispatch={dispatch} />}
    </main>
  );
}

export default App
