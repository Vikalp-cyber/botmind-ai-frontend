import { type ComponentType, type ReactNode } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Activity,
  BookOpen,
  ChevronRight,
  Key,
  LogOut,
  MessageSquare,
  Settings,
  Users,
  Webhook,
  Zap,
} from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

function NavItem({
  to,
  end,
  icon: Icon,
  label,
}: {
  to: string;
  end?: boolean;
  icon: ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        [
          'group relative flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-200 outline-none',
          'focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white',
          isActive
            ? 'bg-gradient-to-r from-primary/[0.12] to-primary/[0.04] text-primary shadow-sm shadow-primary/5'
            : 'text-zinc-600 hover:bg-zinc-100/80 hover:text-zinc-900',
        ].join(' ')
      }
    >
      {({ isActive }) => (
        <>
          <span
            className={`absolute left-0 top-1/2 h-8 w-1 -translate-y-1/2 rounded-full transition-all duration-200 ${
              isActive ? 'bg-primary opacity-100' : 'bg-primary opacity-0 group-hover:opacity-40'
            }`}
            aria-hidden
          />
          <div className="flex min-w-0 flex-1 items-center gap-3 pl-1">
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                isActive
                  ? 'bg-white text-primary shadow-sm ring-1 ring-primary/10'
                  : 'bg-zinc-100/80 text-zinc-500 group-hover:bg-white group-hover:text-zinc-800 group-hover:shadow-sm'
              }`}
            >
              <Icon className="h-[18px] w-[18px]" />
            </span>
            <span className={`truncate ${isActive ? 'font-semibold' : 'font-medium'}`}>{label}</span>
          </div>
          <ChevronRight
            className={`h-4 w-4 shrink-0 transition-all duration-200 ${
              isActive ? 'translate-x-0 text-primary/70 opacity-100' : 'text-zinc-300 opacity-0 group-hover:translate-x-0.5 group-hover:opacity-100'
            }`}
          />
        </>
      )}
    </NavLink>
  );
}

const placeholderNavClass =
  'group relative flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm text-zinc-400 opacity-70 pointer-events-none cursor-not-allowed';

function AppSidebar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="sticky top-0 z-20 hidden h-full min-h-0 w-[272px] shrink-0 flex-col border-r border-zinc-200/80 bg-white/95 shadow-[4px_0_24px_-12px_rgb(0_0_0_/0.08)] backdrop-blur-md md:flex">
      <div className="flex h-[72px] shrink-0 items-center gap-3 border-b border-zinc-100 px-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-violet-600 text-white shadow-lg shadow-primary/25">
          <Zap className="h-6 w-6 fill-white" aria-hidden />
        </div>
        <div className="min-w-0">
          <p className="truncate text-lg font-bold tracking-tight text-zinc-900">Botmind AI</p>
          <p className="truncate text-[11px] font-medium text-zinc-500">Control plane</p>
        </div>
      </div>

      <nav className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-3 py-6" aria-label="Main">
        <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Main menu</p>
        <NavItem to="/" end icon={Activity} label="Usage Summary" />
        <NavItem to="/history" icon={MessageSquare} label="Chat History" />
        <NavItem to="/knowledge" icon={BookOpen} label="Knowledge Base" />
        <NavItem to="/leads" icon={Users} label="Leads" />

        <p className="mb-2 mt-6 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Configuration</p>
        <NavItem to="/keys" icon={Key} label="API Keys" />
        <NavItem to="/webhooks" icon={Webhook} label="Webhooks" />

        <p className="mb-2 mt-6 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">System</p>
        <span className={placeholderNavClass} title="Coming soon">
          <div className="flex min-w-0 flex-1 items-center gap-3 pl-1">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-100/80 text-zinc-400">
              <Users className="h-[18px] w-[18px]" />
            </span>
            <span className="truncate font-medium">Team</span>
          </div>
        </span>
        <span className={placeholderNavClass} title="Coming soon">
          <div className="flex min-w-0 flex-1 items-center gap-3 pl-1">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-100/80 text-zinc-400">
              <Settings className="h-[18px] w-[18px]" />
            </span>
            <span className="truncate font-medium">Settings</span>
          </div>
        </span>
      </nav>

      <div className="shrink-0 border-t border-zinc-100 p-4">
        <div className="rounded-2xl border border-zinc-100 bg-zinc-50/80 p-4 shadow-inner">
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-violet-600 text-lg font-bold text-white shadow-md shadow-primary/20">
              {user?.email?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-zinc-900">{user?.full_name || 'Admin User'}</p>
              <p className="truncate text-[11px] font-medium uppercase tracking-wide text-zinc-500">
                {user?.tenant_slug || 'Personal'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-100 bg-white py-2.5 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400/50 focus-visible:ring-offset-2"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden />
            Sign out
          </button>
        </div>
      </div>
    </aside>
  );
}

type AppShellProps = {
  children: ReactNode;
  /** Classes on the flex container wrapping mobile header + page content */
  contentClassName?: string;
  /** Root shell: default full viewport height; use h-screen min-h-0 overflow-hidden for nested panes */
  rootClassName?: string;
};

export function AppShell({ children, contentClassName = 'flex min-h-0 flex-1 flex-col', rootClassName }: AppShellProps) {
  const { logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className={`flex bg-zinc-100 ${rootClassName ?? 'min-h-screen'}`}>
      <AppSidebar />
      <div className={`min-w-0 flex-1 ${contentClassName}`}>
        <header className="flex h-14 shrink-0 items-center border-b border-zinc-200/80 bg-white/90 px-4 backdrop-blur-md md:hidden">
          <div className="flex items-center gap-2 font-bold text-zinc-900">
            <Zap className="h-6 w-6 fill-primary text-primary" aria-hidden />
            <span>Botmind AI</span>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="ml-auto rounded-lg p-2 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            aria-label="Sign out"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </header>
        {children}
      </div>
    </div>
  );
}
