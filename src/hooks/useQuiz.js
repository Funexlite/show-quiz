import { useEffect, useReducer } from "react";
import { fetchQuestions } from "../api/trivia.js";
import { initialState, quizReducer } from "../state/quizMachine.js";

// The reducer decides WHAT status we're in
export function useQuiz() {
  const [state, dispatch] = useReducer(quizReducer, initialState);

  useEffect(() => {
    if (state.status !== "loading") return;
    const controller = new AbortController();

    // Start the request one tick later
    const timer = setTimeout(async () => {
      try {
        dispatch({ type: "LOADED", questions: await fetchQuestions(state.settings, controller.signal) });
      } catch (error) {
        if (error.name !== "AbortError") dispatch({ type: "FAILED", error: error.code ?? "network" });
      }
    }, 0);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [state.status, state.settings]);

  return [state, dispatch];
}
