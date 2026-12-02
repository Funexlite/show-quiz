export const DEFAULT_SETTINGS = { amount: 10, category: "", difficulty: "" };

const fresh = { questions: [], index: 0, answers: [], error: null };

export const initialState = { status: "menu", settings: DEFAULT_SETTINGS, ...fresh };

const machine = {
  menu: { START: "loading" },
  loading: { LOADED: "question", FAILED: "error", QUIT: "menu" },
  question: { ANSWER: "reveal", TIMEOUT: "reveal", QUIT: "menu" },
  reveal: { NEXT: (s) => (s.index + 1 < s.questions.length ? "question" : "finished"), QUIT: "menu" },
  finished: { AGAIN: "loading", MENU: "menu" },
  error: { RETRY: "loading", MENU: "menu" },
};

// event -> the data changes that come with it
const changes = {
  START: (s, a) => ({ ...fresh, settings: a.settings }),
  AGAIN: () => fresh,
  RETRY: () => ({ error: null }),
  LOADED: (s, a) => ({ questions: a.questions }),
  FAILED: (s, a) => ({ error: a.error }),
  ANSWER: (s, a) => ({ answers: [...s.answers, { choice: a.choice, timeLeft: a.timeLeft }] }),
  TIMEOUT: (s) => ({ answers: [...s.answers, { choice: null, timeLeft: 0 }] }),
  NEXT: (s) => ({ index: Math.min(s.index + 1, s.questions.length - 1) }), // stay on the last index at the end
  QUIT: () => fresh,
  MENU: () => fresh,
};

export function quizReducer(state, action) {
  const next = machine[state.status][action.type];
  if (!next) return state;
  return {
    ...state,
    ...changes[action.type]?.(state, action),
    status: typeof next === "function" ? next(state) : next,
  };
}
