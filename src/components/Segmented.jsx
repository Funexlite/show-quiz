function Segmented({ label, options, value, onChange }) {
  return (
    <div role="radiogroup" aria-label={label}>
      <p className="mb-2 text-sm font-medium text-white/70">{label}</p>
      <div className="flex gap-2">
        {options.map(([optionValue, text]) => (
          <button
            key={text}
            type="button"
            role="radio"
            aria-checked={value === optionValue}
            onClick={() => onChange(optionValue)}
            className={`flex-1 rounded-xl px-3 py-2 font-medium ring-2 transition ${
              value === optionValue ? "bg-bulb text-stage ring-bulb" : "ring-white/20 hover:bg-white/10"
            }`}
          >
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Segmented