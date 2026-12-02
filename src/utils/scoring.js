export const DIFFICULTIES = {
  easy: { label: "Easy", seconds: 25, multiplier: 1, bg: "bg-go" },
  medium: { label: "Medium", seconds: 20, multiplier: 1.5, bg: "bg-bulb" },
  hard: { label: "Hard", seconds: 15, multiplier: 2, bg: "bg-stop" },
};

// 100 points for being right, plus 4 per second left on the clock, times the difficulty multiplier
export const pointsFor = (question, answer) =>
  answer.choice === question.answer
    ? Math.round((100 + answer.timeLeft * 4) * DIFFICULTIES[question.difficulty].multiplier)
    : 0;

export function summarize(questions, answers) {
  const points = answers.map((answer, i) => pointsFor(questions[i], answer));
  return {
    points,
    score: points.reduce((sum, p) => sum + p, 0),
    correct: points.filter(Boolean).length, // a right answer always scores above 0
    total: questions.length,
  };
}

export const shuffle = (list) =>
  list.map((item) => [Math.random(), item]).sort((a, b) => a[0] - b[0]).map(([, item]) => item);
