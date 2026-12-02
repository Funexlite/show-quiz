# Showquiz
 
A game-show trivia quiz. Pick a category and difficulty, race a countdown on every question, and climb a scoreboard that remembers your past rounds.
  
![Showquiz question screen](./screenshot.png)
 
## Features
 
- Questions from the [Open Trivia DB](https://opentdb.com), with any category, difficulty (any, easy, medium, hard), and 5, 10, or 15 questions
- A countdown timer on every question: easy gets 25 seconds, medium 20, hard 15
- Scoring: 100 points per correct answer, plus 4 per second left, times a difficulty multiplier
- Answer with the mouse or by pressing A, B, C, or D
- Correct and wrong answers are marked with a symbol as well as a color
- Round review at the end, with your answer and the right answer for every question
- Scoreboard with your best score, a bar chart of your last 10 rounds, and a "new personal best" badge
- Score history saved in `localStorage`
- Friendly messages for rate limits, unavailable question mixes, and network errors

## Tech stack
 
- [React 19.2](https://react.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Vite](https://vite.dev)
- JavaScript
- [Open Trivia DB](https://opentdb.com/api_config.php) API
## Getting started
 
Requires [Node.js](https://nodejs.org) 18 or newer.
 
```bash
npm install
npm run dev
```
 
Open the URL Vite prints.


## How it works
 
**A state machine.** A round is always in exactly one status, and `quizMachine.js` lists which events each status accepts:
The reducer looks up `machine[status][event]`, and an event that isn't listed for the current status is ignored. That makes bugs like answering twice, or the timer firing after you've clicked, impossible without any extra guard code. `App.jsx` renders exactly one screen per status.
 
**Effects belong to states.** The reducer decides which status you're in. `useQuiz` then watches for `"loading"` and fetches the questions, aborting the request if you cancel. The fetch starts in a `setTimeout` that cleanup clears, so React StrictMode's double-run in development never sends a throwaway request (the API allows one request per 5 seconds).
 
**The timer.** `useCountdown` measures against a fixed deadline instead of subtracting each tick, so it stays accurate in background tabs. It runs only during the `question` status and freezes on `reveal`. `useEffectEvent` lets the timer and the A to D key listener read the latest state without restarting.
 
**Pure reducer.** Randomness (answer shuffling) happens in the API layer, and the clock reading arrives inside the `ANSWER` event, so the reducer stays pure.
 
**Scoring and history.** `scoring.js` turns the raw answers into points and a summary. A finished round is saved to history in the same click that moves to the results screen, so the personal-best check always sees it.

## Limitations
 
- Open Trivia DB limits requests to one every 5 seconds, so starting rounds back to back can show a "slow down" message.
- A round in progress isn't saved, so refreshing returns to the menu.

## Ideas for improvement
 
- A streak bonus
- Unit tests for `quizReducer` and `summarize` with Vitest
- Sound effects with a mute toggle

## Credits
 
Questions from the [Open Trivia DB](https://opentdb.com), used under its Creative Commons license.

## Author
 
[Your Name] · [GitHub](https://github.com/funexlite) · [Portfolio](https://funexlite.github.io)
 