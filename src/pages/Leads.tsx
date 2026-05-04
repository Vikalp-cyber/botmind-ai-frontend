import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { leadsService, type Lead } from '../services/leads';
import { 
  LayoutDashboard, 
  MessageSquare, 
  BookOpen, 
  Users, 
  LogOut, 
  Search, 
  Key,
  Mail, 
  Phone, 
  User, 
  AlertCircle,
  Database,
  Activity,
  Zap,
  Webhook,
  ChevronRight,
  ChevronLeft,
  Filter,
  RefreshCw,
  Clock
} from 'lucide-react';

export default function Leads() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [tagFilter, setTagFilter] = useState<string>('all');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const { data: leadsData, isLoading, isError, refetch } = useQuery({
    queryKey: ['leads', page],
    queryFn: () => leadsService.getLeads(page, 20),
  });

  const filteredLeads = leadsData?.items.filter(lead => {
    const matchesSearch = 
      (lead.name?.toLowerCase().includes(searchQuery.toLowerCase()) || false) ||
      (lead.email?.toLowerCase().includes(searchQuery.toLowerCase()) || false);
    
    const matchesTag = tagFilter === 'all' || lead.tag.toLowerCase() === tagFilter.toLowerCase();
    
    return matchesSearch && matchesTag;
  }) || [];

  const getTagStyles = (tag: string) => {
    switch (tag.toLowerCase()) {
      case 'hot': return 'bg-red-50 text-red-600 border-red-100 shadow-[0_0_8px_rgba(239,68,68,0.1)]';
      case 'warm': return 'bg-orange-50 text-orange-600 border-orange-100 shadow-[0_0_8px_rgba(249,115,22,0.1)]';
      case 'cold': return 'bg-blue-50 text-blue-600 border-blue-100 shadow-[0_0_8px_rgba(59,130,246,0.1)]';
      default: return 'bg-gray-50 text-gray-600 border-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
      {/* Sidebar - Same as Dashboard */}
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
          <Link to="/" className="group flex items-center justify-between px-3 py-2.5 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl transition-all">
            <div className="flex items-center gap-3">
              <Activity className="w-5 h-5" />
              <span className="font-medium">Usage Summary</span>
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
          <Link to="/leads" className="group flex items-center justify-between px-3 py-2.5 text-primary bg-purple-50 rounded-xl transition-all">
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5" />
              <span className="font-semibold">Leads</span>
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
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-1">
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Leads & Prospects</h1>
                <p className="text-gray-500 font-medium">Manage and qualify prospects captured by your AI widgets.</p>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="relative group w-full sm:w-80">
                  <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" />
                  <input
                    type="text"
                    placeholder="Search leads..."
                    className="w-full pl-11 pr-5 py-3 bg-white border border-gray-100 rounded-2xl text-sm font-medium outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 transition-all shadow-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                
                <div className="flex items-center bg-white border border-gray-100 rounded-2xl p-1.5 shadow-sm">
                  <div className="px-3 text-gray-300">
                    <Filter className="w-3.5 h-3.5" />
                  </div>
                  {(['all', 'hot', 'warm', 'cold'] as const).map((tag) => (
                    <button 
                      key={tag}
                      onClick={() => setTagFilter(tag)}
                      className={`px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${
                        tagFilter === tag 
                          ? 'bg-gray-900 text-white shadow-lg shadow-gray-200' 
                          : 'text-gray-400 hover:text-gray-900'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Leads Table Card */}
            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden animate-slide-up">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50/50 border-b border-gray-50">
                      <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Contact Information</th>
                      <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Communication</th>
                      <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Lead Status</th>
                      <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Acquisition</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {isLoading ? (
                      [1, 2, 3, 4, 5].map((i) => (
                        <tr key={i} className="animate-pulse">
                          <td className="px-10 py-6">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-gray-50 rounded-2xl"></div>
                              <div className="space-y-2">
                                <div className="h-4 bg-gray-50 rounded-lg w-32"></div>
                                <div className="h-3 bg-gray-50/50 rounded-lg w-48"></div>
                              </div>
                            </div>
                          </td>
                          <td className="px-10 py-6"><div className="h-5 bg-gray-50 rounded-xl w-32"></div></td>
                          <td className="px-10 py-6"><div className="h-6 bg-gray-50 rounded-full w-16"></div></td>
                          <td className="px-10 py-6 text-right"><div className="h-5 bg-gray-50 rounded-xl w-24 ml-auto"></div></td>
                        </tr>
                      ))
                    ) : isError ? (
                      <tr>
                        <td colSpan={4} className="px-10 py-24 text-center">
                          <div className="w-16 h-16 bg-red-50 rounded-3xl flex items-center justify-center text-red-400 mx-auto mb-6">
                            <AlertCircle className="w-8 h-8" />
                          </div>
                          <p className="text-gray-900 font-bold mb-2 text-lg">Lead Sync Error</p>
                          <button onClick={() => refetch()} className="px-6 py-2 bg-gray-900 text-white rounded-xl text-xs font-bold hover:bg-gray-800 transition-all flex items-center gap-2 mx-auto">
                            <RefreshCw className="w-3.5 h-3.5" />
                            Retry Sync
                          </button>
                        </td>
                      </tr>
                    ) : filteredLeads.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-10 py-24 text-center">
                          <div className="w-16 h-16 bg-gray-50 rounded-3xl flex items-center justify-center text-gray-200 mx-auto mb-6">
                            <Users className="w-8 h-8" />
                          </div>
                          <p className="text-gray-900 font-bold mb-1">No leads found</p>
                          <p className="text-gray-400 text-sm font-medium">Try adjusting your filters or search query.</p>
                        </td>
                      </tr>
                    ) : (
                      filteredLeads.map((lead: Lead, idx) => (
                        <tr 
                          key={lead.id} 
                          className="group hover:bg-gray-50/50 transition-all duration-300 animate-slide-up"
                          style={{ animationDelay: `${idx * 0.05}s` }}
                        >
                          <td className="px-10 py-6">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-white border border-gray-100 rounded-2xl flex items-center justify-center text-gray-400 shadow-sm group-hover:scale-110 transition-transform">
                                <User className="w-6 h-6" />
                              </div>
                              <div className="flex flex-col">
                                <span className="text-sm font-bold text-gray-900 tracking-tight">{lead.name || 'Anonymous Prospect'}</span>
                                <div className="flex items-center gap-1.5 text-xs font-medium text-gray-400">
                                  <Mail className="w-3 h-3 text-purple-400" />
                                  <span>{lead.email || 'Private Identity'}</span>
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-10 py-6">
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
                                <Phone className="w-3.5 h-3.5" />
                              </div>
                              <span className="text-sm font-bold text-gray-700 tracking-tight">{lead.phone || 'N/A'}</span>
                            </div>
                          </td>
                          <td className="px-10 py-6">
                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all ${getTagStyles(lead.tag)}`}>
                              {lead.tag}
                            </span>
                          </td>
                          <td className="px-10 py-6 text-right">
                            <div className="flex flex-col items-end">
                              <span className="text-sm font-bold text-gray-900 tracking-tight">
                                {new Date(lead.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                              </span>
                              <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-300 uppercase tracking-tight">
                                <Clock className="w-3 h-3" />
                                <span>{new Date(lead.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                              </div>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination Controls */}
              {leadsData && leadsData.total_pages > 1 && (
                <div className="px-10 py-6 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Showing <span className="text-gray-900">{filteredLeads.length}</span> Results
                  </p>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setPage(p => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="p-2 rounded-xl border border-gray-100 bg-white text-gray-400 disabled:opacity-30 hover:bg-gray-50 transition-colors shadow-sm"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-[10px] font-black text-gray-900 uppercase tracking-widest">Page {page} / {leadsData.total_pages}</span>
                    <button
                      onClick={() => setPage(p => Math.min(leadsData.total_pages, p + 1))}
                      disabled={page === leadsData.total_pages}
                      className="p-2 rounded-xl border border-gray-100 bg-white text-gray-400 disabled:opacity-30 hover:bg-gray-50 transition-colors shadow-sm"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

