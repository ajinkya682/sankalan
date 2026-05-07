export function NumberStepper({ label, value, onChange }) {
  function update(delta) {
    onChange(Math.max(0, value + delta));
  }

  return (
    <div className="rounded-3xl border border-brand-100 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-base font-medium text-ink">{label}</span>
        <span className="rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700">
          {value}
        </span>
      </div>
      <div className="grid grid-cols-[56px_1fr_56px] gap-3">
        <button
          type="button"
          onClick={() => update(-1)}
          className="rounded-2xl bg-slate-100 text-2xl font-semibold text-slate-700"
        >
          -
        </button>
        <input
          type="number"
          min="0"
          value={value}
          onChange={(event) => onChange(Math.max(0, Number(event.target.value) || 0))}
          className="h-14 rounded-2xl border border-slate-200 px-4 text-center text-xl font-semibold text-ink outline-none ring-brand-200 transition focus:ring"
        />
        <button
          type="button"
          onClick={() => update(1)}
          className="rounded-2xl bg-brand-600 text-2xl font-semibold text-white"
        >
          +
        </button>
      </div>
    </div>
  );
}
