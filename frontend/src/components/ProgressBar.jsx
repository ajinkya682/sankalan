export function ProgressBar({ current, total }) {
  const percentage = Math.min(100, Math.round((current / total) * 100));

  return (
    <div className="rounded-3xl bg-white p-4 shadow-card">
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="text-slate-500">फॉर्म प्रगती</span>
        <span className="font-semibold text-brand-700">{percentage}%</span>
      </div>
      <div className="h-3 rounded-full bg-slate-100">
        <div className="h-3 rounded-full bg-brand-500 transition-all" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
