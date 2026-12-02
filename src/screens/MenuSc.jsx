import { useState } from "react";
import { useCategories } from "../hooks/useCategories.js";
import HistoryPanel from "../components/HistoryPanel.jsx";
import Marquee from "../components/Marquee.jsx";
import Segmented from "../components/Segmented.jsx";

function MenuSc({ settings, dispatch, history, onClearHistory }) {
  const categories = useCategories();
  const [form, setForm] = useState(settings); 
  const set = (key) => (value) => setForm((current) => ({ ...current, [key]: value }));

  const start = (event) => {
    event.preventDefault();
    dispatch({ type: "START", settings: form });
  };

  return (
    <>
      <div className="py-10 text-center sm:py-14">
        <h1 className="font-display text-6xl text-bulb [text-shadow:0_4px_0_var(--color-hot),0_0_40px_rgb(255_79_216/0.5)] sm:text-8xl">
          Showquiz
        </h1>
        <p className="mt-4 text-lg text-white/70">Beat the clock. Climb the scoreboard.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_22rem] lg:items-start">
        <Marquee>
          <form onSubmit={start} className="flex flex-col gap-6">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-white/70">Category</span>
              <select
                value={form.category}
                onChange={(e) => set("category")(e.target.value)}
                className="w-full rounded-xl bg-stage px-3 py-3 ring-2 ring-white/20"
              >
                <option value="">Any category</option>
                {categories.map(({ id, name }) => (
                  <option key={id} value={id}>{name}</option>
                ))}
              </select>
            </label>

            <Segmented
              label="Difficulty"
              value={form.difficulty}
              onChange={set("difficulty")}
              options={[["", "Any"], ["easy", "Easy"], ["medium", "Medium"], ["hard", "Hard"]]}
            />
            <Segmented
              label="Questions"
              value={form.amount}
              onChange={set("amount")}
              options={[[5, "5"], [10, "10"], [15, "15"]]}
            />

            <p className="text-sm text-white/50">
              Harder questions give less time but more points. Quick answers earn a bonus.
            </p>

            <button className="rounded-2xl bg-hot py-4 font-display text-2xl text-stage shadow-[0_5px_0_#a8208f] transition active:translate-y-1 active:shadow-none">
              Start round
            </button>
          </form>
        </Marquee>

        <HistoryPanel history={history} onClear={onClearHistory} />
      </div>
    </>
  );
}

export default MenuSc
