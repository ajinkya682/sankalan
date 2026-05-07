import { LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function AppShell({ title, subtitle, actions, children }) {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen px-4 py-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 rounded-[32px] bg-white/90 p-5 shadow-card backdrop-blur">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-brand-700">{user?.name}</p>
              <h1 className="font-display text-2xl font-semibold text-ink">{title}</h1>
              <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
            </div>
            <div className="flex items-center gap-3">
              {actions}
              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700"
              >
                <LogOut size={16} />
                बाहेर पडा
              </button>
            </div>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
