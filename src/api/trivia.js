import { shuffle } from "../utils/scoring";

const BASE = "https://opentdb.com";
const CODES = { 1: "no-results", 5: "rate-limit" }; 

// An Error that carries a short code the UI can turn into a friendly message
const fail = (code) => Object.assign(new Error(code), { code });

export async function fetchCategories() {
  const res = await fetch(`${BASE}/api_category.php`);
  if (!res.ok) throw fail("failed");
  return (await res.json()).trivia_categories; // [{ id, name }]
}

export async function fetchQuestions({ amount, category, difficulty }, signal) {
  // encode=url3986 so the API sends plain URL-encoded text instead of HTML entities
  const params = new URLSearchParams(
    Object.entries({ amount, category, difficulty, type: "multiple", encode: "url3986" }).filter(([, v]) => v),
  );

  const res = await fetch(`${BASE}/api.php?${params}`, { signal });
  if (res.status === 429) throw fail("rate-limit"); // 1 req per 5 seconds
  if (!res.ok) throw fail("failed");

  const data = await res.json();
  if (data.response_code !== 0) throw fail(CODES[data.response_code] ?? "failed");

  return data.results.map((q) => ({
    category: decodeURIComponent(q.category),
    difficulty: q.difficulty,
    text: decodeURIComponent(q.question),
    answer: decodeURIComponent(q.correct_answer),
    choices: shuffle([...q.incorrect_answers, q.correct_answer].map(decodeURIComponent)),
  }));
}
