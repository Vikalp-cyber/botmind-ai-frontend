import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { keysService, type APIKey } from '../services/keys';
import {
  MessageSquare,
  BookOpen,
  Users,
  Key,
  LogOut,
  Plus,
  Copy,
  Check,
  Shield,
  AlertTriangle,
  Loader2,
  Trash2,
  Eye,
  EyeOff,
  Webhook,
  Zap,
  ChevronRight,
  Clock,
  ShieldCheck,
  Activity
} from 'lucide-react';

export default function APIKeys() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [newKeyName, setNewKeyName] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showKeyId, setShowKeyId] = useState<string | null>(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const { data: keys, isLoading, isError } = useQuery({
    queryKey: ['apiKeys'],
    queryFn: keysService.getKeys,
    retry: false,
  });

  const createMutation = useMutation({
    mutationFn: keysService.createKey,
    onSuccess: () => {
      setNewKeyName('');
      queryClient.invalidateQueries({ queryKey: ['apiKeys'] });
    },
  });

  const handleCopy = (id: string, key: string) => {
    navigator.clipboard.writeText(key);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newKeyName.trim()) {
      createMutation.mutate(newKeyName.trim());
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
          <Link to="/leads" className="group flex items-center justify-between px-3 py-2.5 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl transition-all">
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5" />
              <span className="font-medium">Leads</span>
            </div>
            <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>

          <p className="px-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-6 mb-2">Configuration</p>
          <Link to="/keys" className="group flex items-center justify-between px-3 py-2.5 text-primary bg-purple-50 rounded-xl transition-all">
            <div className="flex items-center gap-3">
              <Key className="w-5 h-5" />
              <span className="font-semibold">API Keys</span>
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
          <div className="max-w-4xl mx-auto space-y-10 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-1">
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">API Management</h1>
                <p className="text-gray-500 font-medium">Securely connect your applications to the Botmind AI infrastructure.</p>
              </div>
            </div>

            {/* Generate Key Section */}
            <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm animate-slide-up">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-purple-50 rounded-2xl flex items-center justify-center text-primary">
                  <Plus className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 tracking-tight">Generate New API Key</h2>
              </div>
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative group">
                  <Key className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" />
                  <input
                    type="text"
                    placeholder="Describe this key (e.g., Production Server)"
                    className="w-full pl-11 pr-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 focus:bg-white transition-all text-sm font-medium"
                    value={newKeyName}
                    onChange={(e) => setNewKeyName(e.target.value)}
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={createMutation.isPending}
                  className="px-8 py-4 bg-gray-900 text-white rounded-2xl text-sm font-bold hover:bg-gray-800 transition-all shadow-xl shadow-gray-200 disabled:opacity-70 flex items-center justify-center gap-3 min-w-[160px]"
                >
                  {createMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <ShieldCheck className="w-5 h-5" />}
                  Generate Key
                </button>
              </form>
            </div>

            {/* Security Notice */}
            <div className="bg-amber-50/50 border border-amber-100/50 rounded-3xl p-6 flex gap-4 animate-slide-up delay-75">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-amber-500 shadow-sm shrink-0">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-amber-900 uppercase tracking-widest">Confidentiality Protocol</p>
                <p className="text-xs text-amber-700/80 leading-relaxed font-medium">
                  Your keys grant full administrative power. Never commit them to version control or reveal them in client-side code.
                  New keys are only revealed in their full raw form once during generation.
                </p>
              </div>
            </div>

            {/* Keys List */}
            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden animate-slide-up delay-150">
              <div className="px-10 py-6 border-b border-gray-50 bg-gray-50/50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-primary" />
                  <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Infrastructure Keys</h3>
                </div>
              </div>
              <div className="divide-y divide-gray-50">
                {isLoading ? (
                  [1, 2].map(i => (
                    <div key={i} className="p-10 animate-pulse flex items-center justify-between">
                      <div className="space-y-2">
                        <div className="h-5 bg-gray-50 rounded-xl w-48"></div>
                        <div className="h-4 bg-gray-50/50 rounded-xl w-32"></div>
                      </div>
                      <div className="h-10 bg-gray-50 rounded-xl w-64"></div>
                    </div>
                  ))
                ) : isError || keys?.length === 0 ? (
                  <div className="p-20 text-center text-gray-400">
                    <div className="w-16 h-16 bg-gray-50 rounded-3xl flex items-center justify-center text-gray-200 mx-auto mb-6">
                      <Shield className="w-8 h-8" />
                    </div>
                    <p className="text-gray-900 font-bold mb-1 text-lg">No Active Keys</p>
                    <p className="text-sm font-medium">Generate your first access key to begin integration.</p>
                  </div>
                ) : (
                  keys?.map((key: APIKey, idx) => (
                    <div
                      key={key.id}
                      className="p-10 hover:bg-gray-50/50 transition-all duration-300 animate-slide-up"
                      style={{ animationDelay: `${idx * 0.05}s` }}
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="space-y-1.5 min-w-[200px]">
                          <div className="flex items-center gap-3">
                            <h4 className="font-bold text-gray-900 tracking-tight">{key.name}</h4>
                            <span className="text-[10px] font-black px-2 py-0.5 bg-green-50 text-green-600 rounded-lg border border-green-100 uppercase tracking-widest">Live</span>
                          </div>
                          <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                            <Clock className="w-3 h-3" />
                            <span>
                              Issued: {key.created_at ? new Date(key.created_at).toLocaleDateString() : 'Recently'}
                            </span>
                          </div>
                        </div>

                        <div className="flex-1 flex flex-col sm:flex-row items-center gap-4">
                          <div className="flex-1 w-full bg-gray-50 border border-gray-100 rounded-[1.25rem] px-5 py-3.5 flex items-center justify-between group transition-all hover:border-purple-200">
                            <code className="text-sm text-gray-500 font-mono tracking-wider overflow-hidden">
                              {showKeyId === key.id ? (key.raw_key || '••••••••••••••••') : '••••••••••••••••••••••••••••••••'}
                            </code>
                            <div className="flex items-center gap-2 ml-4">
                              <button
                                onClick={() => setShowKeyId(showKeyId === key.id ? null : key.id)}
                                className="p-2 text-gray-400 hover:text-primary hover:bg-white rounded-xl transition-all shadow-sm"
                                title={showKeyId === key.id ? "Conceal" : "Reveal"}
                              >
                                {showKeyId === key.id ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                              </button>
                              {key.raw_key && (
                                <button
                                  onClick={() => handleCopy(key.id, key.raw_key!)}
                                  className="p-2 text-gray-400 hover:text-primary hover:bg-white rounded-xl transition-all shadow-sm"
                                  title="Copy"
                                >
                                  {copiedId === key.id ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                                </button>
                              )}
                            </div>
                          </div>
                          <button className="p-3 text-gray-300 hover:text-red-500 transition-colors rounded-xl hover:bg-red-50 group">
                            <Trash2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

