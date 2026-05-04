import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { webhooksService, type WebhookEndpoint } from '../services/webhooks';
import { 
  LayoutDashboard, 
  MessageSquare, 
  BookOpen, 
  Users, 
  Key, 
  Webhook, 
  LogOut, 
  Plus, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  ExternalLink,
  Globe,
  Lock,
  Trash2,
  Zap,
  ChevronRight,
  Activity,
  RefreshCw,
  Terminal,
  Settings
} from 'lucide-react';

export default function Webhooks() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  const [provider, setProvider] = useState('custom');
  const [url, setUrl] = useState('');
  const [secret, setSecret] = useState('');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const { data: endpoints, isLoading, isError, refetch } = useQuery({
    queryKey: ['webhooks'],
    queryFn: webhooksService.getEndpoints,
  });

  const createMutation = useMutation({
    mutationFn: webhooksService.createEndpoint,
    onSuccess: () => {
      setSuccessMsg('Webhook endpoint created successfully!');
      setUrl('');
      setSecret('');
      queryClient.invalidateQueries({ queryKey: ['webhooks'] });
      setTimeout(() => setSuccessMsg(null), 5000);
    },
    onError: (err: any) => {
      setErrorMsg(err.response?.data?.message || 'Failed to create webhook');
    },
  });

  const testMutation = useMutation({
    mutationFn: webhooksService.testWebhook,
    onSuccess: () => {
      setSuccessMsg('Test dispatch sent! Check your endpoint.');
      setTimeout(() => setSuccessMsg(null), 5000);
    },
    onError: () => {
      setErrorMsg('Test dispatch failed.');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url) {
      createMutation.mutate({ provider, url, secret: secret || null });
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
          <Link to="/keys" className="group flex items-center justify-between px-3 py-2.5 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl transition-all">
            <div className="flex items-center gap-3">
              <Key className="w-5 h-5" />
              <span className="font-medium">API Keys</span>
            </div>
            <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
          <Link to="/webhooks" className="group flex items-center justify-between px-3 py-2.5 text-primary bg-purple-50 rounded-xl transition-all">
            <div className="flex items-center gap-3">
              <Webhook className="w-5 h-5" />
              <span className="font-semibold">Webhooks</span>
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
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Real-time Webhooks</h1>
                <p className="text-gray-500 font-medium">Broadcast platform events to your external services and workflows.</p>
              </div>
            </div>

            {/* Creation Form Card */}
            <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm animate-slide-up">
              <div className="flex items-center gap-3 mb-10">
                <div className="w-10 h-10 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
                   <Plus className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 tracking-tight">Register New Endpoint</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                {successMsg && (
                  <div className="flex items-center gap-3 p-4 bg-green-50 text-green-700 rounded-2xl text-sm font-bold border border-green-100 animate-in fade-in slide-in-from-top-2">
                    <CheckCircle2 className="w-5 h-5" />
                    {successMsg}
                  </div>
                )}
                {errorMsg && (
                  <div className="flex items-center gap-3 p-4 bg-red-50 text-red-700 rounded-2xl text-sm font-bold border border-red-100 animate-in shake">
                    <AlertCircle className="w-5 h-5" />
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                      <Settings className="w-3.5 h-3.5 text-primary" />
                      Integration Provider
                    </label>
                    <div className="relative">
                      <select
                        className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 focus:bg-white transition-all text-sm font-bold appearance-none cursor-pointer"
                        value={provider}
                        onChange={(e) => setProvider(e.target.value)}
                      >
                        <option value="custom">Standard Webhook</option>
                        <option value="slack">Slack Incoming</option>
                        <option value="zapier">Zapier Automation</option>
                      </select>
                      <ChevronRight className="w-4 h-4 absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 rotate-90 pointer-events-none" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                      <Globe className="w-3.5 h-3.5 text-primary" />
                      Endpoint Destination
                    </label>
                    <div className="relative group">
                       <Terminal className="w-4 h-4 absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary transition-colors" />
                      <input
                        type="url"
                        placeholder="https://hooks.example.com/..."
                        className="w-full pl-12 pr-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 focus:bg-white transition-all text-sm font-medium"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                    <Lock className="w-3.5 h-3.5 text-primary" />
                    Payload Authentication Secret
                  </label>
                  <input
                    type="password"
                    placeholder="Enter signing secret for validation..."
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 focus:bg-white transition-all text-sm font-medium"
                    value={secret}
                    onChange={(e) => setSecret(e.target.value)}
                  />
                </div>

                <div className="flex justify-end pt-4 border-t border-gray-50">
                  <button
                    type="submit"
                    disabled={createMutation.isPending}
                    className="flex items-center gap-3 px-10 py-4 bg-gray-900 text-white rounded-2xl text-sm font-bold hover:bg-gray-800 transition-all shadow-xl shadow-gray-200 disabled:opacity-70"
                  >
                    {createMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Plus className="w-5 h-5" />}
                    Deploy Webhook
                  </button>
                </div>
              </form>
            </div>

            {/* Endpoints List Section */}
            <div className="space-y-6 animate-slide-up delay-150">
              <div className="flex items-center justify-between px-2">
                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-gray-900">Operational Endpoints</h2>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Active event delivery pipelines</p>
                </div>
                <button 
                  onClick={() => refetch()} 
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-100 rounded-xl text-xs font-bold text-gray-500 hover:text-primary hover:border-primary transition-all shadow-sm"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Refresh
                </button>
              </div>

              <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                <div className="divide-y divide-gray-50">
                  {isLoading ? (
                    [1, 2].map(i => (
                      <div key={i} className="p-10 animate-pulse flex flex-col gap-4">
                        <div className="h-5 bg-gray-50 rounded-xl w-1/4"></div>
                        <div className="h-4 bg-gray-50/50 rounded-xl w-3/4"></div>
                      </div>
                    ))
                  ) : isError || endpoints?.length === 0 ? (
                    <div className="p-20 text-center">
                      <div className="w-16 h-16 bg-gray-50 rounded-3xl flex items-center justify-center text-gray-200 mx-auto mb-6">
                        <Globe className="w-8 h-8" />
                      </div>
                      <p className="text-gray-900 font-bold mb-1 text-lg">No Webhooks Configured</p>
                      <p className="text-sm font-medium text-gray-400">Initialize your first endpoint to start receiving events.</p>
                    </div>
                  ) : (
                    endpoints?.map((ep: WebhookEndpoint, idx) => (
                      <div 
                        key={ep.id} 
                        className="p-10 hover:bg-gray-50/50 transition-all duration-300 group animate-slide-up"
                        style={{ animationDelay: `${idx * 0.05}s` }}
                      >
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                          <div className="space-y-3 min-w-0 flex-1">
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-black text-gray-900 uppercase tracking-widest bg-gray-50 px-3 py-1 rounded-lg border border-gray-100">{ep.provider}</span>
                              <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${ep.is_active ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-gray-50 text-gray-400 border border-gray-100'}`}>
                                <div className={`w-1.5 h-1.5 rounded-full ${ep.is_active ? 'bg-green-500 animate-pulse' : 'bg-gray-300'}`}></div>
                                {ep.is_active ? 'Online' : 'Disabled'}
                              </div>
                            </div>
                            <div className="flex items-center gap-2.5 text-sm font-medium text-gray-500 group-hover:text-gray-900 transition-colors truncate">
                              <ExternalLink className="w-4 h-4 text-primary shrink-0" />
                              <code className="text-xs tracking-tight bg-white px-2 py-1 rounded-lg border border-gray-50 truncate">
                                {ep.url}
                              </code>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => testMutation.mutate()}
                              disabled={testMutation.isPending}
                              className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-100 rounded-2xl text-xs font-bold text-gray-700 hover:text-primary hover:border-primary hover:shadow-lg hover:shadow-purple-50 transition-all shadow-sm disabled:opacity-50"
                            >
                              {testMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                              Dispatch Test
                            </button>
                            <button className="p-3 text-gray-300 hover:text-red-500 transition-all rounded-2xl hover:bg-red-50 group/trash">
                              <Trash2 className="w-5 h-5 group-hover/trash:scale-110 transition-transform" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

