import { useEffect, useState } from "react";

const KEY = "showquiz-history";

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? [];
  } catch {
    return [];
  }
};

// Past rounds, newest first
export function useHistory() {
  const [history, setHistory] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(history));
    } catch {
      /* storage unavailable: history just won't persist */
    }
  }, [history]);

  return {
    history,
    add: (entry) => setHistory((list) => [entry, ...list].slice(0, 30)), // keep the latest 30
    clear: () => setHistory([]),
  };
}
