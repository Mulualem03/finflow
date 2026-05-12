import { BarChart3, FileText, History, Home, Landmark, LogOut, ShieldCheck } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/', label: 'Dashboard', icon: Home },
  { to: '/transactions', label: 'Transactions', icon: BarChart3 },
  { to: '/invoices', label: 'Invoices', icon: FileText },
  { to: '/approvals', label: 'Approvals', icon: ShieldCheck },
  { to: '/audit', label: 'Audit Log', icon: History }
];

export function Layout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-cream text-ink">
      <aside className="fixed left-0 top-0 hidden h-full w-72 border-r border-ink/10 bg-card p-6 lg:block">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-ink text-cream">
            <Landmark size={22} />
          </div>
          <div>
            <p className="text-xl font-black tracking-tight">FinFlow</p>
            <p className="text-sm text-ink/60">Business Banking</p>
          </div>
        </div>

        <nav className="mt-10 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const hidden = item.to === '/audit' && user?.role !== 'owner';
            if (hidden) return null;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                    isActive ? 'bg-ink text-cream' : 'text-ink/70 hover:bg-ink/5 hover:text-ink'
                  }`
                }
              >
                <Icon size={18} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-ink/10 bg-cream p-4">
          <p className="font-bold">{user?.name}</p>
          <p className="text-sm text-ink/60">{user?.email}</p>
          <p className="mt-1 text-xs uppercase tracking-wide text-moss">{user?.role.replaceAll('_', ' ')}</p>
          <button onClick={logout} className="mt-4 flex items-center gap-2 text-sm font-bold text-rust">
            <LogOut size={16} /> Sign out
          </button>
        </div>
      </aside>

      <main className="lg:pl-72">
        <div className="mx-auto max-w-7xl px-5 py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
