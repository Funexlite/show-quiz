import Marquee from "../components/Marquee.jsx";

const MESSAGES = {
  "rate-limit": ["Slow down a second", "The trivia server allows one request every 5 seconds. Wait a moment, then try again."],
  "no-results": ["Not enough questions", "That mix doesn't have enough questions. Try fewer questions or a different category."],
  network: ["Can't reach the studio", "Check your connection and try again."],
  failed: ["Something went wrong", "The trivia server sent back an unexpected response."],
};

export default function ErrorSc({ code, dispatch }) {
  const [title, detail] = MESSAGES[code] ?? MESSAGES.failed;

  return (
    <Marquee className="mx-auto mt-16 max-w-xl text-center">
      <h1 className="font-display text-3xl text-stop">{title}</h1>
      <p className="mt-3 text-white/70">{detail}</p>
      <div className="mt-6 flex justify-center gap-3">
        {code !== "no-results" && (
          <button onClick={() => dispatch({ type: "RETRY" })} className="rounded-xl bg-bulb px-5 py-2.5 font-semibold text-stage">
            Try again
          </button>
        )}
        <button onClick={() => dispatch({ type: "MENU" })} className="rounded-xl px-5 py-2.5 ring-2 ring-white/30 hover:bg-white/10">
          Back to menu
        </button>
      </div>
    </Marquee>
  );
}
