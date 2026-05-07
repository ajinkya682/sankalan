export function StatCard({ title, value, hint }) {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-card">
      <p className="text-sm text-slate-500">{title}</p>
      <p className="mt-2 text-3xl font-semibold text-ink">{value}</p>
      <p className="mt-2 text-sm text-brand-700">{hint}</p>
    </div>
  );
}
