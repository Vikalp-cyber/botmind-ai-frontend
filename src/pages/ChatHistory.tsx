import { useState, useRef, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { historyService, type ChatSession } from '../services/history';
import { 
  LayoutDashboard, 
  MessageSquare, 
  LogOut, 
  Loader2, 
  AlertCircle, 
  Clock, 
  Search, 
  BookOpen, 
  Users, 
  Key, 
  Webhook,
  Zap,
  Activity,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

export default function ChatHistory() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  
  const [page, setPage] = useState(1);
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Fetch Sessions
  const { 
    data: sessionsData, 
    isLoading: isLoadingSessions, 
    isError: isErrorSessions,
    refetch: refetchSessions
  } = useQuery({
    queryKey: ['chatSessions', page],
    queryFn: () => historyService.getSessions(page, 20),
  });

  // Fetch Messages for Selected Session
  const {
    data: messages,
    isLoading: isLoadingMessages,
    isError: isErrorMessages,
  } = useQuery({
    queryKey: ['chatMessages', selectedSessionId],
    queryFn: () => historyService.getSessionMessages(selectedSessionId!),
    enabled: !!selectedSessionId,
  });

  // Auto scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Set initial selected session
  useEffect(() => {
    if (sessionsData?.items && sessionsData.items.length > 0 && !selectedSessionId) {
      setSelectedSessionId(sessionsData.items[0].session_id);
    }
  }, [sessionsData, selectedSessionId]);

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Unknown date';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return 'Invalid date';
      return new Intl.DateTimeFormat('en-US', { 
        month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
      }).format(date);
    } catch (e) {
      return 'Invalid date';
    }
  };

  return (
    <div className="h-screen bg-gray-50 flex overflow-hidden font-sans">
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
          <Link to="/history" className="group flex items-center justify-between px-3 py-2.5 text-primary bg-purple-50 rounded-xl transition-all">
            <div className="flex items-center gap-3">
              <MessageSquare className="w-5 h-5" />
              <span className="font-semibold">Chat History</span>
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

      {/* Sessions Sidebar */}
      <div className="w-80 bg-white border-r border-gray-100 flex flex-col shadow-sm z-10 animate-fade-in">
        <div className="h-16 px-6 border-b border-gray-50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-primary" />
            <h2 className="font-bold text-gray-900">Conversations</h2>
          </div>
          <div className="text-gray-400 p-1.5 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors">
            <Search className="w-4 h-4" />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {isLoadingSessions ? (
            <div className="p-4 space-y-6">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="animate-pulse space-y-2">
                  <div className="h-4 bg-gray-50 rounded-lg w-3/4"></div>
                  <div className="h-3 bg-gray-50/50 rounded-lg w-1/2"></div>
                </div>
              ))}
            </div>
          ) : isErrorSessions ? (
            <div className="p-8 text-center bg-red-50/50 rounded-3xl mx-3">
              <AlertCircle className="w-8 h-8 text-red-400 mx-auto mb-3" />
              <p className="text-xs font-bold text-gray-600 uppercase mb-4">Sync Error</p>
              <button onClick={() => refetchSessions()} className="text-sm text-primary font-bold hover:underline">Retry</button>
            </div>
          ) : sessionsData?.items?.length === 0 ? (
            <div className="p-12 text-center text-gray-400 space-y-3">
              <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto">
                <MessageSquare className="w-6 h-6 text-gray-200" />
              </div>
              <p className="text-sm font-medium">No history yet.</p>
            </div>
          ) : (
            sessionsData?.items.map((session: ChatSession) => (
              <button
                key={session.session_id}
                onClick={() => setSelectedSessionId(session.session_id)}
                className={`w-full group flex flex-col gap-1.5 p-4 rounded-2xl transition-all duration-200 ${
                  selectedSessionId === session.session_id 
                    ? 'bg-primary/5 text-primary' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className={`font-bold text-sm truncate ${selectedSessionId === session.session_id ? 'text-primary' : 'text-gray-900'}`}>
                    {session.title || `Session ${session.session_id.substring(0, 8)}`}
                  </p>
                  <ChevronRight className={`w-3 h-3 transition-transform ${selectedSessionId === session.session_id ? 'translate-x-0' : '-translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'}`} />
                </div>
                <div className="flex items-center text-[10px] font-bold uppercase tracking-tight text-gray-400 gap-1.5">
                  <Clock className="w-3 h-3" />
                  <span>{formatDate(session.last_activity || session.created_at)}</span>
                </div>
              </button>
            ))
          )}
        </div>

        {/* Pagination Controls */}
        {sessionsData && sessionsData.total_pages > 1 && (
          <div className="p-4 border-t border-gray-50 flex justify-between items-center bg-gray-50/50">
            <button 
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-1.5 rounded-lg border border-gray-100 bg-white text-gray-400 disabled:opacity-30 hover:bg-gray-50 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Page {page} / {sessionsData.total_pages}</span>
            <button 
              onClick={() => setPage(p => Math.min(sessionsData.total_pages, p + 1))}
              disabled={page === sessionsData.total_pages}
              className="p-1.5 rounded-lg border border-gray-100 bg-white text-gray-400 disabled:opacity-30 hover:bg-gray-50 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Main Chat Panel */}
      <div className="flex-1 flex flex-col bg-gray-50/30 relative overflow-hidden">
        {selectedSessionId ? (
          <div className="flex flex-col h-full animate-fade-in">
            <header className="h-16 bg-white border-b border-gray-100 flex items-center px-8 sticky top-0 z-10 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">
                    {sessionsData?.items.find(s => s.session_id === selectedSessionId)?.title || `Session ${selectedSessionId.substring(0, 8)}`}
                  </h3>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">Active Conversation</p>
                </div>
              </div>
            </header>

            <div className="flex-1 overflow-y-auto p-6 sm:p-10 lg:p-12 scroll-smooth">
              {isLoadingMessages ? (
                <div className="flex flex-col items-center justify-center h-full gap-4">
                  <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Retrieving Messages...</p>
                </div>
              ) : isErrorMessages ? (
                <div className="flex flex-col items-center justify-center h-full text-center max-w-sm mx-auto">
                  <div className="w-16 h-16 bg-red-100 rounded-3xl flex items-center justify-center text-red-600 mb-6">
                    <AlertCircle className="w-8 h-8" />
                  </div>
                  <p className="text-gray-900 font-bold mb-2 text-lg">Message Sync Failed</p>
                  <p className="text-gray-500 text-sm font-medium">There was a problem retrieving the chat logs for this session.</p>
                </div>
              ) : messages?.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-4">
                   <div className="w-16 h-16 bg-gray-100 rounded-3xl flex items-center justify-center text-gray-200">
                    <MessageSquare className="w-8 h-8" />
                  </div>
                  <p className="text-sm font-bold uppercase tracking-widest">No messages recorded</p>
                </div>
              ) : (
                <div className="space-y-8 max-w-5xl mx-auto pb-10">
                  {messages?.map((msg, idx) => {
                    const isUser = msg.role === 'user';
                    return (
                      <div 
                        key={msg.id} 
                        className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-slide-up`}
                        style={{ animationDelay: `${idx * 0.05}s` }}
                      >
                        <div className={`flex flex-col gap-2 ${isUser ? 'items-end' : 'items-start'} max-w-[85%] sm:max-w-[75%]`}>
                          <div className={`rounded-[2rem] px-7 py-4 shadow-sm transition-all hover:shadow-md ${
                            isUser 
                              ? 'bg-primary text-white rounded-br-none shadow-purple-100' 
                              : 'bg-white text-gray-800 border border-gray-100 rounded-bl-none shadow-gray-100'
                          }`}>
                            <p className="text-[15px] leading-relaxed whitespace-pre-wrap font-medium">
                              {msg.content}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 px-2">
                             <span className={`text-[10px] font-bold uppercase tracking-tight ${isUser ? 'text-primary' : 'text-gray-400'}`}>
                              {isUser ? 'You' : 'Assistant'}
                            </span>
                            <span className="text-[10px] text-gray-300">•</span>
                            <span className="text-[10px] font-bold text-gray-300 uppercase tracking-tight">
                              {formatDate(msg.created_at)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center animate-fade-in">
            <div className="w-24 h-24 bg-white rounded-[2.5rem] border border-gray-100 shadow-xl flex items-center justify-center text-gray-100 mb-8 transform hover:scale-110 transition-transform duration-500">
              <MessageSquare className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-extrabold text-gray-900 tracking-tight mb-2">Select a Conversation</h3>
            <p className="text-sm font-medium text-gray-400 max-w-xs text-center">Choose a chat session from the history to view the full interaction transcript.</p>
          </div>
        )}
      </div>
    </div>
  );
}

