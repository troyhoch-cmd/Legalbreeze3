import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Scale, LayoutDashboard, FileText, Search, Settings,
  LogOut, Menu, X, ChevronDown, Shield, Users, BarChart3, Bell, Plug, PenTool,
  Building, Activity
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const navItems = [
  { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Documents', href: '/dashboard/documents', icon: FileText },
  { label: 'AI Research', href: '/dashboard/research', icon: Search },
  { label: 'Drafting', href: '/dashboard/drafting', icon: PenTool },
  { label: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
  { label: 'Integrations', href: '/dashboard/integrations', icon: Plug },
  { label: 'Settings', href: '/dashboard/settings', icon: Settings },
];

const adminItems = [
  { label: 'Admin Panel', href: '/admin', icon: Shield },
  { label: 'User Management', href: '/admin/users', icon: Users },
  { label: 'Firm Management', href: '/admin/firms', icon: Building },
  { label: 'Audit Logs', href: '/admin/audit-logs', icon: Activity },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { profile, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const isActive = (href: string) => location.pathname === href;

  async function handleSignOut() {
    await signOut();
    navigate('/');
  }

  const roleLabel = profile?.role === 'admin' ? 'Firm Admin'
    : profile?.role === 'paralegal' ? 'Paralegal'
    : profile?.role === 'support' ? 'Support Staff'
    : 'Attorney';

  return (
    <div className="min-h-screen bg-surface-base flex">
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-surface-raised border-r border-surface-border transform transition-transform duration-200 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-full flex flex-col">
          <div className="h-16 flex items-center justify-between px-5 border-b border-surface-border">
            <Link to="/" className="flex items-center gap-2">
              <Scale className="w-6 h-6 text-brand-500" strokeWidth={2.2} />
              <span className="text-lg font-bold text-slate-50 tracking-tight">
                Legalbree<span className="text-brand-500">ze</span><span className="text-[0.6rem] align-super text-slate-500 ml-0.5">TM</span>
              </span>
            </Link>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-slate-50">
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            <p className="px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Main
            </p>
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-raised ${
                  isActive(item.href)
                    ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20'
                    : 'text-slate-300 hover:bg-surface-overlay hover:text-slate-50'
                }`}
              >
                <item.icon className="w-4.5 h-4.5 shrink-0" />
                {item.label}
              </Link>
            ))}

            {profile?.is_platform_admin && (
              <>
                <div className="pt-4" />
                <p className="px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Platform
                </p>
                {adminItems.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-raised ${
                      isActive(item.href)
                        ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20'
                        : 'text-slate-300 hover:bg-surface-overlay hover:text-slate-50'
                    }`}
                  >
                    <item.icon className="w-4.5 h-4.5 shrink-0" />
                    {item.label}
                  </Link>
                ))}
              </>
            )}
          </nav>

          <div className="p-3 border-t border-surface-border">
            <button
              onClick={handleSignOut}
              className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:bg-surface-overlay hover:text-slate-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-raised"
            >
              <LogOut className="w-4.5 h-4.5" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-30 bg-black/60 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        <header className="h-16 bg-surface-raised/80 backdrop-blur-sm border-b border-surface-border flex items-center justify-between px-4 sm:px-6 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-slate-400 hover:text-slate-50">
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-sm font-semibold text-slate-50 hidden sm:block">
              {navItems.find((i) => isActive(i.href))?.label
                || adminItems.find((i) => isActive(i.href))?.label
                || 'Dashboard'}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative p-2 text-slate-400 hover:text-slate-50 hover:bg-surface-overlay rounded-lg transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-500 rounded-full" />
            </button>

            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 pl-3 pr-2 py-1.5 rounded-lg hover:bg-surface-overlay transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-surface-elevated border border-surface-border-light flex items-center justify-center text-slate-50 text-xs font-bold shrink-0">
                  {profile?.full_name?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-sm font-medium text-slate-50 leading-tight">{profile?.full_name || 'User'}</p>
                  <p className="text-xs text-slate-400">{roleLabel}</p>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>

              {userMenuOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setUserMenuOpen(false)} />
                  <div className="absolute right-0 top-full mt-1 w-52 bg-surface-overlay rounded-xl shadow-lg shadow-black/30 border border-surface-border py-2 z-40 animate-fade-in">
                    <Link
                      to="/dashboard/settings"
                      onClick={() => setUserMenuOpen(false)}
                      className="block px-4 py-2 text-sm text-slate-200 hover:bg-surface-elevated"
                    >
                      Account Settings
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="w-full text-left px-4 py-2 text-sm text-error-400 hover:bg-surface-elevated"
                    >
                      Sign Out
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
