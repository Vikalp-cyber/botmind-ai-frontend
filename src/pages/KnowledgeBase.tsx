import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { knowledgeService, type KnowledgeDocument } from '../services/knowledge';
import { 
  LayoutDashboard, 
  BookOpen, 
  LogOut, 
  Plus, 
  FileText, 
  Link as LinkIcon, 
  Upload, 
  Loader2, 
  CheckCircle2, 
  AlertCircle, 
  Database,
  MessageSquare,
  Users,
  Key,
  Webhook,
  Zap,
  Activity,
  ChevronRight,
  TrendingUp,
  Globe,
  FileUp,
  RefreshCw
} from 'lucide-react';

type IngestType = 'text' | 'url' | 'file';

export default function KnowledgeBase() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  const [activeTab, setActiveTab] = useState<IngestType>('text');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const { data: documents, isLoading: isLoadingDocs, isError: isErrorDocs, refetch: refetchDocs } = useQuery({
    queryKey: ['knowledgeDocuments'],
    queryFn: knowledgeService.getDocuments,
  });

  const textMutation = useMutation({
    mutationFn: knowledgeService.ingestText,
    onSuccess: () => handleSuccess('Text ingestion started!'),
    onError: (err: any) => handleError(err),
  });

  const urlMutation = useMutation({
    mutationFn: knowledgeService.ingestUrl,
    onSuccess: () => handleSuccess('URL ingestion started!'),
    onError: (err: any) => handleError(err),
  });

  const fileMutation = useMutation({
    mutationFn: ({ title, file }: { title: string, file: File }) => knowledgeService.ingestFile(title, file),
    onSuccess: () => handleSuccess('File upload successful!'),
    onError: (err: any) => handleError(err),
  });

  const handleSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setErrorMsg(null);
    setTitle('');
    setContent('');
    setFile(null);
    queryClient.invalidateQueries({ queryKey: ['knowledgeDocuments'] });
    setTimeout(() => setSuccessMsg(null), 5000);
  };

  const handleError = (err: any) => {
    setErrorMsg(err.response?.data?.message || 'Failed to process request');
    setSuccessMsg(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    if (activeTab === 'text' && content) {
      textMutation.mutate({ title, text: content });
    } else if (activeTab === 'url' && content) {
      urlMutation.mutate({ title, url: content });
    } else if (activeTab === 'file' && file) {
      fileMutation.mutate({ title, file });
    }
  };

  const isPending = textMutation.isPending || urlMutation.isPending || fileMutation.isPending;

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
          <Link to="/knowledge" className="group flex items-center justify-between px-3 py-2.5 text-primary bg-purple-50 rounded-xl transition-all">
            <div className="flex items-center gap-3">
              <BookOpen className="w-5 h-5" />
              <span className="font-semibold">Knowledge Base</span>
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
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Knowledge Base</h1>
                <p className="text-gray-500 font-medium">Train your AI with custom documents, URLs, and text content.</p>
              </div>
              <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl border border-gray-100 shadow-sm">
                <div className="px-4 py-2 bg-purple-50 rounded-xl text-xs font-bold text-primary flex items-center gap-2">
                  <Database className="w-3.5 h-3.5" />
                  {documents?.length || 0} Documents
                </div>
              </div>
            </div>

            {/* Ingestion Section */}
            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden animate-slide-up">
              <div className="flex border-b border-gray-50 p-2 gap-1">
                <button
                  onClick={() => setActiveTab('text')}
                  className={`flex-1 py-3.5 text-xs font-bold uppercase tracking-widest transition-all rounded-2xl flex items-center justify-center gap-3 ${
                    activeTab === 'text' ? 'text-primary bg-purple-50 shadow-sm' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50/50'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  Text Content
                </button>
                <button
                  onClick={() => setActiveTab('url')}
                  className={`flex-1 py-3.5 text-xs font-bold uppercase tracking-widest transition-all rounded-2xl flex items-center justify-center gap-3 ${
                    activeTab === 'url' ? 'text-primary bg-purple-50 shadow-sm' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50/50'
                  }`}
                >
                  <Globe className="w-4 h-4" />
                  Web URL
                </button>
                <button
                  onClick={() => setActiveTab('file')}
                  className={`flex-1 py-3.5 text-xs font-bold uppercase tracking-widest transition-all rounded-2xl flex items-center justify-center gap-3 ${
                    activeTab === 'file' ? 'text-primary bg-purple-50 shadow-sm' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50/50'
                  }`}
                >
                  <FileUp className="w-4 h-4" />
                  File Upload
                </button>
              </div>

              <div className="p-10">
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
                        <TrendingUp className="w-3.5 h-3.5 text-primary" />
                        Document Title
                      </label>
                      <input
                        type="text"
                        placeholder="E.g. Technical Specifications"
                        className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 focus:bg-white transition-all text-gray-900 font-medium placeholder:text-gray-300"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                      />
                    </div>
                    {activeTab !== 'file' ? (
                      <div className="space-y-2">
                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                          {activeTab === 'text' ? <FileText className="w-3.5 h-3.5 text-primary" /> : <Globe className="w-3.5 h-3.5 text-primary" />}
                          {activeTab === 'text' ? 'Quick Content' : 'Resource URL'}
                        </label>
                        <input
                          type={activeTab === 'text' ? 'text' : 'url'}
                          placeholder={activeTab === 'text' ? 'Paste content excerpt...' : 'https://example.com/docs'}
                          className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 focus:bg-white transition-all text-gray-900 font-medium placeholder:text-gray-300"
                          value={content}
                          onChange={(e) => setContent(e.target.value)}
                          required
                        />
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                          <FileUp className="w-3.5 h-3.5 text-primary" />
                          Source File
                        </label>
                        <div className="relative">
                          <input
                            type="file"
                            onChange={(e) => setFile(e.target.files?.[0] || null)}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                            required
                          />
                          <div className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-between text-gray-400">
                            <span className="text-sm font-medium truncate max-w-[200px]">
                              {file ? file.name : 'Select document...'}
                            </span>
                            <div className="px-3 py-1 bg-white border border-gray-100 rounded-lg text-[10px] font-bold text-primary uppercase">Browse</div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {activeTab === 'text' && content.length > 30 && (
                    <div className="space-y-2 animate-in fade-in slide-in-from-top-4">
                      <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Full Knowledge Corpus</label>
                      <textarea
                        rows={6}
                        placeholder="Detailed documentation content..."
                        className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-[2rem] outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 focus:bg-white transition-all text-gray-900 font-medium leading-relaxed placeholder:text-gray-300"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                      />
                    </div>
                  )}

                  <div className="flex justify-end pt-4 border-t border-gray-50">
                    <button
                      type="submit"
                      disabled={isPending}
                      className="group flex items-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-2xl text-sm font-bold hover:bg-gray-800 transition-all shadow-xl shadow-gray-200 disabled:opacity-70"
                    >
                      {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Plus className="w-5 h-5" />}
                      Add to Knowledge Base
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Documents List */}
            <div className="space-y-6 animate-slide-up delay-150">
              <div className="flex items-center justify-between px-2">
                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-gray-900">Ingested Intelligence</h2>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Active documents powering your AI</p>
                </div>
                <button 
                  onClick={() => refetchDocs()} 
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-100 rounded-xl text-xs font-bold text-gray-500 hover:text-primary hover:border-primary transition-all shadow-sm"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Refresh
                </button>
              </div>

              <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50/50 border-b border-gray-50">
                        <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Document</th>
                        <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Source Type</th>
                        <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Processing Status</th>
                        <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Chunks</th>
                        <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Added</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {isLoadingDocs ? (
                        [1, 2, 3].map((i) => (
                          <tr key={i} className="animate-pulse">
                            <td className="px-10 py-6"><div className="h-5 bg-gray-50 rounded-xl w-48"></div></td>
                            <td className="px-10 py-6"><div className="h-5 bg-gray-50 rounded-xl w-24"></div></td>
                            <td className="px-10 py-6"><div className="h-5 bg-gray-50 rounded-xl w-32"></div></td>
                            <td className="px-10 py-6"><div className="h-5 bg-gray-50 rounded-xl w-12"></div></td>
                            <td className="px-10 py-6 text-right"><div className="h-5 bg-gray-50 rounded-xl w-20 ml-auto"></div></td>
                          </tr>
                        ))
                      ) : isErrorDocs ? (
                        <tr>
                          <td colSpan={5} className="px-10 py-24 text-center">
                            <div className="w-16 h-16 bg-red-50 rounded-3xl flex items-center justify-center text-red-400 mx-auto mb-6">
                              <AlertCircle className="w-8 h-8" />
                            </div>
                            <p className="text-gray-900 font-bold mb-1">Failed to sync documents</p>
                            <p className="text-gray-400 text-sm">Please check your intelligence engine connection.</p>
                          </td>
                        </tr>
                      ) : documents?.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="px-10 py-24 text-center">
                            <div className="w-16 h-16 bg-gray-50 rounded-3xl flex items-center justify-center text-gray-200 mx-auto mb-6">
                              <Database className="w-8 h-8" />
                            </div>
                            <p className="text-gray-900 font-bold mb-1">Your knowledge base is empty</p>
                            <p className="text-gray-400 text-sm">Add documents above to start training your AI.</p>
                          </td>
                        </tr>
                      ) : (
                        documents?.map((doc: KnowledgeDocument) => (
                          <tr key={doc.id} className="group hover:bg-gray-50/50 transition-all duration-300">
                            <td className="px-10 py-6">
                              <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                                  doc.source_type === 'file' ? 'bg-blue-50 text-blue-600' : doc.source_type === 'url' ? 'bg-green-50 text-green-600' : 'bg-purple-50 text-purple-600'
                                } group-hover:scale-110`}>
                                  {doc.source_type === 'file' ? <FileUp className="w-5 h-5" /> : doc.source_type === 'url' ? <Globe className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                                </div>
                                <span className="text-sm font-bold text-gray-900 tracking-tight">{doc.title}</span>
                              </div>
                            </td>
                            <td className="px-10 py-6">
                              <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-lg bg-gray-50 text-gray-500 border border-gray-100">
                                {doc.source_type}
                              </span>
                            </td>
                            <td className="px-10 py-6">
                              <div className="flex items-center gap-2.5">
                                <div className={`w-2.5 h-2.5 rounded-full shadow-sm ${
                                  (doc.status === 'completed' || doc.status === 'active') ? 'bg-green-500' : doc.status === 'processing' ? 'bg-blue-500 animate-pulse' : 'bg-gray-300'
                                }`}></div>
                                <span className="text-xs font-bold text-gray-700 capitalize tracking-tight">{doc.status}</span>
                              </div>
                            </td>
                            <td className="px-10 py-6">
                              <span className="text-sm font-black text-gray-900">{doc.chunk_count || 0}</span>
                              <span className="text-[10px] font-bold text-gray-400 uppercase ml-1.5">Nodes</span>
                            </td>
                            <td className="px-10 py-6 text-right">
                              <p className="text-xs font-bold text-gray-900">{new Date(doc.created_at).toLocaleDateString()}</p>
                              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Added Date</p>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

