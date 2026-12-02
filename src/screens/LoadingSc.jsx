function LoadingSc({ dispatch }) {
  return (
    <div className="grid min-h-[60vh] place-content-center gap-6 text-center" aria-busy="true">
      <div className="flex justify-center gap-3">
        {[0, 1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className="size-4 animate-pulse rounded-full bg-bulb motion-reduce:animate-none"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
      <p className="font-display text-2xl">Warming up the studio…</p>
      <button onClick={() => dispatch({ type: "QUIT" })} className="text-sm text-white/60 underline underline-offset-4 hover:text-white">
        Cancel
      </button>
    </div>
  );
}

export default LoadingSc
