import { useMemo, type ComponentType, type ReactNode } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../store/useAuthStore';
import { usageService } from '../services/usage';
import { AppShell } from '../components/AppShell';
import { Zap, Database, DollarSign, AlertCircle, TrendingUp, ArrowUpRight, Sparkles, Radio } from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

function StatCard({
  label,
  children,
  icon: Icon,
  iconClass,
  badge,
  loading,
}: {
  label: string;
  children: ReactNode;
  icon: ComponentType<{ className?: string }>;
  iconClass: string;
  badge?: ReactNode;
  loading?: boolean;
}) {
  return (
    <div
      className="stat-card-shine group relative overflow-hidden rounded-2xl border border-zinc-200/60 bg-white p-5 shadow-[0_1px_2px_rgb(0_0_0_/0.04)] ring-1 ring-black/[0.02] transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/15 hover:shadow-[0_12px_40px_-12px_rgb(0_0_0_/0.12)] motion-reduce:transform-none"
      role="status"
      aria-busy={loading}
    >
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-primary/[0.07] to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden
      />
      <div className="relative flex items-start justify-between gap-3">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${iconClass} shadow-inner`}
        >
          <Icon className="h-5 w-5" />
        </div>
        {badge ? <div className="shrink-0">{badge}</div> : null}
      </div>
      <p className="relative mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">{label}</p>
      {loading ? (
        <div className="relative mt-2 h-9 w-2/3 animate-pulse rounded-lg bg-zinc-100" />
      ) : (
        <div className="relative mt-1 tabular-nums tracking-tight text-zinc-900">{children}</div>
      )}
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuthStore();

  const salutation = useMemo(() => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  }, []);

  const { data: usage, isLoading, isError, refetch } = useQuery({
    queryKey: ['usageSummary'],
    queryFn: usageService.getSummary,
  });

  const chartData = usage?.history || [
    { date: 'Mon', requests: 120, tokens: 4000 },
    { date: 'Tue', requests: 200, tokens: 6500 },
    { date: 'Wed', requests: 150, tokens: 5000 },
    { date: 'Thu', requests: 300, tokens: 10000 },
    { date: 'Fri', requests: 250, tokens: 8000 },
    { date: 'Sat', requests: 180, tokens: 6000 },
    { date: 'Sun', requests: 400, tokens: 15000 },
  ];

  const firstName = user?.full_name?.split(' ')[0] || 'Admin';

  return (
    <AppShell>
      <main className="dashboard-surface flex-1 overflow-y-auto">
          <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:space-y-10 lg:px-10 lg:py-10 motion-safe:animate-fade-in">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 shadow-sm backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden />
                  Dashboard
                </div>
                <div>
                  <h1 className="text-balance text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">System overview</h1>
                  <p className="mt-2 max-w-xl text-pretty text-base leading-relaxed text-zinc-600">
                    {salutation}, {firstName}. Here&apos;s a live snapshot of requests, tokens, and spend.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-4 py-2 text-xs font-semibold text-emerald-800 shadow-sm ring-1 ring-emerald-500/10">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-40 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  API live
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-gradient-to-r from-primary/[0.08] to-violet-600/[0.06] px-4 py-2 text-xs font-semibold text-violet-900 shadow-sm ring-1 ring-primary/10">
                  <Radio className="h-3.5 w-3.5 text-primary" aria-hidden />
                  Workspace: {user?.tenant_slug || 'Personal'}
                </div>
              </div>
            </div>

            {isError ? (
              <div className="flex flex-col items-center justify-center rounded-3xl border border-red-100 bg-white p-12 text-center shadow-lg shadow-red-500/5 ring-1 ring-red-500/5">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                  <AlertCircle className="h-8 w-8" />
                </div>
                <h2 className="text-xl font-bold text-zinc-900">Sync error</h2>
                <p className="mt-2 max-w-md text-zinc-600">
                  We couldn&apos;t reach the intelligence engine. Check your connection and try again.
                </p>
                <button
                  type="button"
                  onClick={() => refetch()}
                  className="mt-8 rounded-2xl bg-zinc-900 px-8 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2"
                >
                  Retry connection
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-5 motion-safe:animate-slide-up">
                  <StatCard
                    label="Total requests"
                    icon={TrendingUp}
                    iconClass="from-sky-400/20 to-sky-600/10 text-sky-600"
                    loading={isLoading}
                    badge={
                      <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700 ring-1 ring-emerald-500/15">
                        +12.5%
                      </span>
                    }
                  >
                    <span className="text-3xl font-bold sm:text-[2rem]">
                      {usage?.total_requests?.toLocaleString() ?? 0}
                    </span>
                    <span className="ml-1 text-sm font-semibold text-zinc-400">/mo</span>
                  </StatCard>

                  <StatCard
                    label="Input tokens"
                    icon={Zap}
                    iconClass="from-amber-400/25 to-amber-600/10 text-amber-600"
                    loading={isLoading}
                  >
                    <span className="text-3xl font-bold sm:text-[2rem]">{usage?.prompt_tokens?.toLocaleString() ?? 0}</span>
                  </StatCard>

                  <StatCard
                    label="Output tokens"
                    icon={Zap}
                    iconClass="from-violet-400/25 to-primary/15 text-primary"
                    loading={isLoading}
                  >
                    <span className="text-3xl font-bold sm:text-[2rem]">{usage?.completion_tokens?.toLocaleString() ?? 0}</span>
                  </StatCard>

                  <StatCard
                    label="Total billing"
                    icon={DollarSign}
                    iconClass="from-emerald-400/20 to-emerald-600/10 text-emerald-600"
                    loading={isLoading}
                  >
                    <span className="text-3xl font-bold sm:text-[2rem]">${(usage?.total_cost ?? 0).toFixed(4)}</span>
                  </StatCard>

                  <StatCard
                    label="Cache performance"
                    icon={Database}
                    iconClass="from-indigo-400/20 to-indigo-600/10 text-indigo-600"
                    loading={isLoading}
                  >
                    <span className="inline-flex items-baseline gap-1">
                      <span className="text-3xl font-bold sm:text-[2rem]">{usage?.cache_hits?.toLocaleString() ?? 0}</span>
                      <ArrowUpRight className="h-4 w-4 translate-y-0.5 text-zinc-300" aria-hidden />
                    </span>
                  </StatCard>
                </div>

                <section
                  className="overflow-hidden rounded-3xl border border-zinc-200/70 bg-white shadow-[0_2px_8px_rgb(0_0_0_/0.04)] ring-1 ring-black/[0.02] motion-safe:animate-slide-up motion-safe:[animation-delay:80ms]"
                  aria-labelledby="velocity-heading"
                >
                  <div className="border-b border-zinc-100 bg-zinc-50/40 px-5 py-5 sm:px-8 sm:py-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h2 id="velocity-heading" className="text-lg font-bold text-zinc-900 sm:text-xl">
                          Intelligence velocity
                        </h2>
                        <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                          Token distribution · last 7 days
                        </p>
                      </div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-500 shadow-sm">
                        <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_rgb(170_59_255_/0.65)]" />
                        Total tokens
                      </div>
                    </div>
                  </div>

                  <div className="px-3 pb-6 pt-2 sm:px-6 sm:pb-8">
                    {isLoading ? (
                      <div className="flex h-80 flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/50">
                        <div className="mb-3 h-10 w-10 animate-spin rounded-full border-2 border-primary/20 border-t-primary motion-reduce:animate-none" />
                        <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Loading metrics</span>
                      </div>
                    ) : (
                      <div className="h-72 w-full min-h-[280px] sm:h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={chartData} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}>
                            <defs>
                              <linearGradient id="dashTokenFill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#aa3bff" stopOpacity={0.22} />
                                <stop offset="55%" stopColor="#aa3bff" stopOpacity={0.06} />
                                <stop offset="100%" stopColor="#aa3bff" stopOpacity={0} />
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="4 8" vertical={false} stroke="#e4e4e7" strokeOpacity={0.9} />
                            <XAxis
                              dataKey="date"
                              axisLine={false}
                              tickLine={false}
                              tick={{ fill: '#71717a', fontSize: 11, fontWeight: 600 }}
                              dy={10}
                            />
                            <YAxis
                              axisLine={false}
                              tickLine={false}
                              tick={{ fill: '#71717a', fontSize: 11, fontWeight: 600 }}
                              tickFormatter={(value) => `${value / 1000}k`}
                              width={44}
                            />
                            <Tooltip
                              cursor={{ stroke: '#aa3bff', strokeWidth: 1, strokeDasharray: '4 4' }}
                              contentStyle={{
                                borderRadius: '14px',
                                border: '1px solid #27272a',
                                backgroundColor: '#18181b',
                                boxShadow: '0 20px 40px -12px rgb(0 0 0 / 0.35)',
                                padding: '12px 14px',
                              }}
                              itemStyle={{ color: '#fafafa', fontSize: '13px', fontWeight: 600 }}
                              labelStyle={{
                                color: '#a1a1aa',
                                fontSize: '10px',
                                marginBottom: '6px',
                                textTransform: 'uppercase',
                                letterSpacing: '0.08em',
                                fontWeight: 700,
                              }}
                            />
                            <Area
                              type="monotone"
                              dataKey="tokens"
                              stroke="#9333ea"
                              strokeWidth={2.5}
                              fill="url(#dashTokenFill)"
                              animationDuration={1400}
                              activeDot={{ r: 5, fill: '#aa3bff', stroke: '#fff', strokeWidth: 2 }}
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    )}
                  </div>
                </section>
              </>
            )}
          </div>
        </main>
    </AppShell>
  );
}
