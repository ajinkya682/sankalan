export function AuthShell({ title, subtitle, children }) {
  return (
    <div className="min-h-screen px-4 py-6">
      <div className="mx-auto max-w-md">
        <div className="mb-6 rounded-[32px] bg-brand-900 p-6 text-white shadow-card">
          <p className="text-sm uppercase tracking-[0.3em] text-brand-100">Sankalan Digital</p>
          <h1 className="mt-3 font-display text-3xl font-semibold">{title}</h1>
          <p className="mt-2 text-sm text-brand-50">{subtitle}</p>
        </div>
        {children}
      </div>
    </div>
  );
}
