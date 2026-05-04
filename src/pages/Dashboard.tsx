import { useNavigate, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../store/useAuthStore';
import { usageService } from '../services/usage';
import { 
  LayoutDashboard, 
  Users, 
  Settings, 
  LogOut, 
  Activity, 
  Zap, 
  Database, 
  DollarSign, 
  AlertCircle, 
  MessageSquare, 
  BookOpen, 
  Key, 
  Webhook,
  TrendingUp,
  ArrowUpRight,
  ChevronRight
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export default function Dashboard() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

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

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-68 bg-white border-r border-gray-100 hidden md:flex md:flex-col sticky top-0 h-screen shadow-sm z-20">
        <div className="h-16 flex items-center px-6 border-b border-gray-50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
              <Zap className="w-5 h-5 fill-primary" />
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">Botmind AI</span>
          </div>
        </div>
        
        <div className="flex-1 py-8 flex flex-col gap-1 px-4 overflow-y-auto">
          <p className="px-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Main Menu</p>
          <Link to="/" className="group flex items-center justify-between px-3 py-2.5 text-primary bg-purple-50 rounded-xl transition-all">
            <div className="flex items-center gap-3">
              <Activity className="w-5 h-5" />
              <span className="font-semibold">Usage Summary</span>
            </div>
            <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
          <Link to="/history" className="group flex items-center justify-between px-3 py-2.5 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl transition-all">
            <div className="flex items-center gap-3">
              <MessageSquare className="w-5 h-5" />
              <span className="font-medium">Chat History</span>
            </div>
            <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
          <Link to="/knowledge" className="group flex items-center justify-between px-3 py-2.5 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl transition-all">
            <div className="flex items-center gap-3">
              <BookOpen className="w-5 h-5" />
              <span className="font-medium">Knowledge Base</span>
            </div>
            <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
          <Link to="/leads" className="group flex items-center justify-between px-3 py-2.5 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl transition-all">
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5" />
              <span className="font-medium">Leads</span>
            </div>
            <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>

          <p className="px-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-6 mb-2">Configuration</p>
          <Link to="/keys" className="group flex items-center justify-between px-3 py-2.5 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl transition-all">
            <div className="flex items-center gap-3">
              <Key className="w-5 h-5" />
              <span className="font-medium">API Keys</span>
            </div>
            <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
          <Link to="/webhooks" className="group flex items-center justify-between px-3 py-2.5 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl transition-all">
            <div className="flex items-center gap-3">
              <Webhook className="w-5 h-5" />
              <span className="font-medium">Webhooks</span>
            </div>
            <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>

          <p className="px-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-6 mb-2">System</p>
          <Link to="#" className="group flex items-center justify-between px-3 py-2.5 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl transition-all">
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5" />
              <span className="font-medium">Team</span>
            </div>
            <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
          <Link to="#" className="group flex items-center justify-between px-3 py-2.5 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl transition-all">
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5" />
              <span className="font-medium">Settings</span>
            </div>
            <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
        </div>

        <div className="p-4 border-t border-gray-100">
          <div className="bg-gray-50 rounded-2xl p-4 mb-2">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-lg shadow-sm">
                {user?.email?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-gray-900 truncate">{user?.full_name || 'Admin User'}</p>
                <p className="text-[10px] text-gray-500 truncate font-medium uppercase tracking-tight">{user?.tenant_slug || 'Personal'}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 py-2 text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 bg-gray-50/30">
        <header className="h-16 bg-white border-b border-gray-100 flex items-center px-6 md:hidden">
          <div className="flex items-center gap-2 text-primary font-bold text-xl">
            <Zap className="w-6 h-6 fill-primary" />
            <span>Botmind AI</span>
          </div>
          <button onClick={handleLogout} className="ml-auto p-2 text-gray-400 hover:text-gray-900 transition-colors">
            <LogOut className="w-5 h-5" />
          </button>
        </header>

        <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
          <div className="max-w-7xl mx-auto space-y-10 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1">
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">System Overview</h1>
                <p className="text-gray-500 font-medium">Welcome back, {user?.full_name?.split(' ')[0] || 'Admin'}. Here's what's happening today.</p>
              </div>
              <div className="flex items-center gap-3 bg-white p-1.5 rounded-2xl border border-gray-100 shadow-sm">
                <div className="px-4 py-2 bg-gray-50 rounded-xl text-xs font-bold text-gray-500 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  API Live
                </div>
                <div className="px-4 py-2 bg-primary/5 rounded-xl text-xs font-bold text-primary">
                  Workspace: {user?.tenant_slug || 'Personal'}
                </div>
              </div>
            </div>

            {isError ? (
              <div className="bg-red-50 border border-red-100 rounded-3xl p-12 flex flex-col items-center justify-center text-center shadow-sm">
                <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center text-red-600 mb-6">
                  <AlertCircle className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Sync Error</h3>
                <p className="text-gray-500 max-w-sm mb-8">We couldn't reach the intelligence engine. Please check your connection or retry.</p>
                <button 
                  onClick={() => refetch()}
                  className="px-8 py-3 bg-gray-900 text-white rounded-2xl text-sm font-bold hover:bg-gray-800 transition-all shadow-xl shadow-gray-200"
                >
                  Retry Connection
                </button>
              </div>
            ) : (
              <>
                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 animate-slide-up">
                  {/* Total Requests */}
                  <div className="group bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                        <TrendingUp className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">+12.5%</span>
                    </div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total Requests</h3>
                    {isLoading ? (
                      <div className="h-9 bg-gray-50 rounded-xl w-3/4 animate-pulse mt-2"></div>
                    ) : (
                      <div className="flex items-baseline gap-1">
                        <p className="text-3xl font-black text-gray-900 tracking-tighter">{usage?.total_requests?.toLocaleString() || 0}</p>
                        <span className="text-xs font-bold text-gray-400">/mo</span>
                      </div>
                    )}
                  </div>
                  
                  {/* Prompt Tokens */}
                  <div className="group bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 group-hover:scale-110 transition-transform">
                        <Zap className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Input Tokens</h3>
                    {isLoading ? (
                      <div className="h-9 bg-gray-50 rounded-xl w-3/4 animate-pulse mt-2"></div>
                    ) : (
                      <p className="text-3xl font-black text-gray-900 tracking-tighter">{usage?.prompt_tokens?.toLocaleString() || 0}</p>
                    )}
                  </div>

                  {/* Completion Tokens */}
                  <div className="group bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform">
                        <Zap className="w-5 h-5 fill-purple-600" />
                      </div>
                    </div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Output Tokens</h3>
                    {isLoading ? (
                      <div className="h-9 bg-gray-50 rounded-xl w-3/4 animate-pulse mt-2"></div>
                    ) : (
                      <p className="text-3xl font-black text-gray-900 tracking-tighter">{usage?.completion_tokens?.toLocaleString() || 0}</p>
                    )}
                  </div>
                  
                  {/* Total Cost */}
                  <div className="group bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 group-hover:scale-110 transition-transform">
                        <DollarSign className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total Billing</h3>
                    {isLoading ? (
                      <div className="h-9 bg-gray-50 rounded-xl w-3/4 animate-pulse mt-2"></div>
                    ) : (
                      <p className="text-3xl font-black text-gray-900 tracking-tighter">${(usage?.total_cost || 0).toFixed(4)}</p>
                    )}
                  </div>

                  {/* Cache Hits */}
                  <div className="group bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                        <Database className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Cache Performance</h3>
                    {isLoading ? (
                      <div className="h-9 bg-gray-50 rounded-xl w-3/4 animate-pulse mt-2"></div>
                    ) : (
                      <div className="flex items-baseline gap-1">
                        <p className="text-3xl font-black text-gray-900 tracking-tighter">{usage?.cache_hits?.toLocaleString() || 0}</p>
                        <ArrowUpRight className="w-4 h-4 text-gray-300" />
                      </div>
                    )}
                  </div>
                </div>

                {/* Visualization Section */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm animate-slide-up delay-150">
                  <div className="flex items-center justify-between mb-10">
                    <div className="space-y-1">
                      <h3 className="text-xl font-bold text-gray-900">Intelligence Velocity</h3>
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Token Distribution • Last 7 Days</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 rounded-full border border-gray-100">
                        <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(170,59,255,0.6)]"></div>
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tight">Total Tokens</span>
                      </div>
                    </div>
                  </div>

                  {isLoading ? (
                    <div className="h-80 w-full bg-gray-50/50 rounded-3xl animate-pulse flex flex-col items-center justify-center border border-gray-50">
                      <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4"></div>
                      <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">Calculating Metrics...</span>
                    </div>
                  ) : (
                    <div className="h-80 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                          data={chartData}
                          margin={{ top: 0, right: 0, left: -20, bottom: 0 }}
                        >
                          <defs>
                            <linearGradient id="colorTokens" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#aa3bff" stopOpacity={0.15}/>
                              <stop offset="95%" stopColor="#aa3bff" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="6 6" vertical={false} stroke="#f1f5f9" />
                          <XAxis 
                            dataKey="date" 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }} 
                            dy={15}
                          />
                          <YAxis 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }}
                            tickFormatter={(value) => `${value / 1000}k`}
                          />
                          <Tooltip 
                            cursor={{ stroke: '#aa3bff', strokeWidth: 1, strokeDasharray: '4 4' }}
                            contentStyle={{ 
                              borderRadius: '16px', 
                              border: 'none', 
                              backgroundColor: '#0f172a',
                              boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                              padding: '12px'
                            }}
                            itemStyle={{ color: '#f8fafc', fontSize: '12px', fontWeight: 'bold' }}
                            labelStyle={{ color: '#94a3b8', fontSize: '10px', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}
                          />
                          <Area 
                            type="monotone" 
                            dataKey="tokens" 
                            stroke="#aa3bff" 
                            strokeWidth={4}
                            fillOpacity={1} 
                            fill="url(#colorTokens)" 
                            animationDuration={2000}
                            activeDot={{ r: 6, fill: '#aa3bff', stroke: '#fff', strokeWidth: 3 }}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
