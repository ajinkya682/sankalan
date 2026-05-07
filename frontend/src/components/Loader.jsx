export function Loader({ label = 'लोड होत आहे...' }) {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="rounded-full bg-white px-5 py-3 text-sm font-medium text-brand-700 shadow-card">
        {label}
      </div>
    </div>
  );
}
