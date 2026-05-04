import { useState, useRef, useEffect, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../store/useAuthStore';
import { historyService, type ChatSession } from '../services/history';
import { AppShell } from '../components/AppShell';
import {
  MessageSquare,
  AlertCircle,
  Clock,
  Search,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Bot,
  User,
} from 'lucide-react';

export default function ChatHistory() {
  const { user } = useAuthStore();

  const [page, setPage] = useState(1);
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const {
    data: sessionsData,
    isLoading: isLoadingSessions,
    isError: isErrorSessions,
    refetch: refetchSessions,
  } = useQuery({
    queryKey: ['chatSessions', page],
    queryFn: () => historyService.getSessions(page, 20),
  });

  const {
    data: messages,
    isLoading: isLoadingMessages,
    isError: isErrorMessages,
  } = useQuery({
    queryKey: ['chatMessages', selectedSessionId],
    queryFn: () => historyService.getSessionMessages(selectedSessionId!),
    enabled: !!selectedSessionId,
  });

  const filteredSessions = useMemo(() => {
    const items = sessionsData?.items ?? [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (s) =>
        (s.title || '').toLowerCase().includes(q) || s.session_id.toLowerCase().includes(q),
    );
  }, [sessionsData, searchQuery]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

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
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(date);
    } catch {
      return 'Invalid date';
    }
  };

  const selectedTitle =
    sessionsData?.items.find((s) => s.session_id === selectedSessionId)?.title ||
    (selectedSessionId ? `Session ${selectedSessionId.substring(0, 8)}` : '');

  const firstName = user?.full_name?.split(' ')[0] || 'Admin';

  return (
    <AppShell rootClassName="h-dvh min-h-0 overflow-hidden" contentClassName="flex min-h-0 flex-1 flex-col">
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden md:flex-row">
        {/* Conversations column */}
        <section
          className="flex min-h-0 w-full shrink-0 flex-col border-zinc-200/80 bg-white shadow-[4px_0_24px_-16px_rgb(0_0_0_/0.12)] md:w-[300px] md:border-r"
          aria-label="Conversation list"
        >
          <div className="flex h-[72px] shrink-0 items-center justify-between gap-2 border-b border-zinc-100 px-4">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-zinc-50/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                <Sparkles className="h-3 w-3 text-primary" aria-hidden />
                Inbox
              </div>
              <h2 className="mt-1 truncate text-base font-bold tracking-tight text-zinc-900">Conversations</h2>
            </div>
          </div>

          <div className="shrink-0 border-b border-zinc-100 px-3 py-3">
            <label className="relative block">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
                aria-hidden
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sessions…"
                className="w-full rounded-xl border border-zinc-200/80 bg-zinc-50/80 py-2.5 pl-9 pr-3 text-sm text-zinc-900 placeholder:text-zinc-400 shadow-inner outline-none transition focus:border-primary/30 focus:bg-white focus:ring-2 focus:ring-primary/20"
              />
            </label>
          </div>

          <div className="min-h-0 flex-1 space-y-1.5 overflow-y-auto px-3 py-3 motion-safe:animate-fade-in">
            {isLoadingSessions ? (
              <div className="space-y-3 p-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="animate-pulse space-y-2 rounded-2xl border border-zinc-100 bg-zinc-50/80 p-4">
                    <div className="h-4 w-3/4 rounded-lg bg-zinc-200/80" />
                    <div className="h-3 w-1/2 rounded-lg bg-zinc-100" />
                  </div>
                ))}
              </div>
            ) : isErrorSessions ? (
              <div className="mx-1 rounded-2xl border border-red-100 bg-red-50/50 p-6 text-center ring-1 ring-red-500/10">
                <AlertCircle className="mx-auto mb-3 h-8 w-8 text-red-500" />
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600">Sync error</p>
                <button
                  type="button"
                  onClick={() => refetchSessions()}
                  className="mt-4 text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                >
                  Retry
                </button>
              </div>
            ) : filteredSessions.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-zinc-100 bg-zinc-50 text-zinc-300">
                  <MessageSquare className="h-7 w-7" />
                </div>
                <p className="text-sm font-semibold text-zinc-700">
                  {searchQuery.trim() ? 'No matching sessions' : 'No history yet'}
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                  {searchQuery.trim() ? 'Try a different search term.' : 'New chats will appear here.'}
                </p>
              </div>
            ) : (
              filteredSessions.map((session: ChatSession) => {
                const active = selectedSessionId === session.session_id;
                return (
                  <button
                    key={session.session_id}
                    type="button"
                    onClick={() => setSelectedSessionId(session.session_id)}
                    className={[
                      'stat-card-shine group w-full rounded-2xl border p-3.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35',
                      active
                        ? 'border-primary/25 bg-gradient-to-r from-primary/[0.1] to-violet-600/[0.04] shadow-md shadow-primary/10 ring-1 ring-primary/15'
                        : 'border-zinc-200/60 bg-white/90 ring-1 ring-black/[0.02] hover:border-primary/20 hover:shadow-md',
                    ].join(' ')}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p
                        className={`line-clamp-2 text-sm font-semibold leading-snug ${
                          active ? 'text-primary' : 'text-zinc-900'
                        }`}
                      >
                        {session.title || `Session ${session.session_id.substring(0, 8)}`}
                      </p>
                      <ChevronRight
                        className={`mt-0.5 h-4 w-4 shrink-0 transition-transform ${
                          active
                            ? 'translate-x-0 text-primary'
                            : 'text-zinc-300 opacity-0 group-hover:translate-x-0.5 group-hover:opacity-100'
                        }`}
                        aria-hidden
                      />
                    </div>
                    <div className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-zinc-400">
                      <Clock className="h-3.5 w-3.5" aria-hidden />
                      <span>{formatDate(session.last_activity || session.created_at)}</span>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {sessionsData && sessionsData.total_pages > 1 ? (
            <div className="flex shrink-0 items-center justify-between gap-2 border-t border-zinc-100 bg-zinc-50/60 px-3 py-3">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="rounded-xl border border-zinc-200 bg-white p-2 text-zinc-500 shadow-sm transition hover:bg-zinc-50 disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                aria-label="Previous page"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                Page {page} / {sessionsData.total_pages}
              </span>
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(sessionsData.total_pages, p + 1))}
                disabled={page === sessionsData.total_pages}
                className="rounded-xl border border-zinc-200 bg-white p-2 text-zinc-500 shadow-sm transition hover:bg-zinc-50 disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                aria-label="Next page"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          ) : null}
        </section>

        {/* Transcript */}
        <div className="dashboard-surface flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
          {selectedSessionId ? (
            <div className="flex min-h-0 flex-1 flex-col motion-safe:animate-fade-in">
              <header className="flex shrink-0 items-center gap-3 border-b border-zinc-200/80 bg-white/90 px-4 py-4 backdrop-blur-md sm:px-8">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-violet-600/10 text-primary ring-1 ring-primary/15">
                  <MessageSquare className="h-5 w-5" aria-hidden />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-base font-bold text-zinc-900">{selectedTitle}</h3>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
                    Transcript · {firstName}
                  </p>
                </div>
              </header>

              <div className="min-h-0 flex-1 overflow-y-auto scroll-smooth px-4 py-6 sm:px-8 sm:py-8">
                {isLoadingMessages ? (
                  <div className="flex h-full min-h-[240px] flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-zinc-200 bg-white/50">
                    <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary/20 border-t-primary motion-reduce:animate-none" />
                    <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Loading messages</p>
                  </div>
                ) : isErrorMessages ? (
                  <div className="flex h-full min-h-[240px] flex-col items-center justify-center rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm ring-1 ring-red-500/5">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                      <AlertCircle className="h-7 w-7" />
                    </div>
                    <p className="text-lg font-bold text-zinc-900">Message sync failed</p>
                    <p className="mt-2 max-w-sm text-sm text-zinc-600">
                      We couldn&apos;t load messages for this session. Try again or pick another conversation.
                    </p>
                  </div>
                ) : messages?.length === 0 ? (
                  <div className="flex h-full min-h-[240px] flex-col items-center justify-center gap-3 rounded-2xl border border-zinc-200/80 bg-white/60 text-zinc-400">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-zinc-100 bg-zinc-50 text-zinc-300">
                      <MessageSquare className="h-7 w-7" />
                    </div>
                    <p className="text-xs font-bold uppercase tracking-widest">No messages in this session</p>
                  </div>
                ) : (
                  <div className="mx-auto max-w-3xl space-y-6 pb-10">
                    {messages?.map((msg, idx) => {
                      const isUser = msg.role === 'user';
                      return (
                        <div
                          key={msg.id}
                          className={`flex ${isUser ? 'justify-end' : 'justify-start'} motion-safe:animate-slide-up`}
                          style={{ animationDelay: `${Math.min(idx, 12) * 40}ms` }}
                        >
                          <div
                            className={`flex max-w-[min(100%,520px)] flex-col gap-2 ${isUser ? 'items-end' : 'items-start'}`}
                          >
                            <div
                              className={[
                                'relative overflow-hidden rounded-2xl px-4 py-3.5 shadow-sm ring-1 sm:px-5 sm:py-4',
                                isUser
                                  ? 'bg-gradient-to-br from-primary to-violet-600 text-white ring-primary/20 shadow-lg shadow-primary/15'
                                  : 'border border-zinc-200/80 bg-white text-zinc-800 ring-black/[0.02] shadow-[0_2px_12px_rgb(0_0_0_/0.04)]',
                              ].join(' ')}
                            >
                              {!isUser ? (
                                <div
                                  className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-primary/[0.06] blur-2xl"
                                  aria-hidden
                                />
                              ) : null}
                              <p className="relative whitespace-pre-wrap text-[15px] leading-relaxed">{msg.content}</p>
                            </div>
                            <div className="flex items-center gap-2 px-1">
                              <span
                                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                                  isUser ? 'bg-primary/10 text-primary' : 'bg-zinc-100 text-zinc-500'
                                }`}
                              >
                                {isUser ? (
                                  <User className="h-3 w-3" aria-hidden />
                                ) : (
                                  <Bot className="h-3 w-3" aria-hidden />
                                )}
                                {isUser ? 'You' : 'Assistant'}
                              </span>
                              <span className="text-[10px] font-semibold uppercase tracking-wide text-zinc-300">·</span>
                              <span className="text-[10px] font-semibold uppercase tracking-wide text-zinc-400">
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
            <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center motion-safe:animate-fade-in">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-zinc-200/80 bg-white shadow-lg shadow-zinc-200/50 ring-1 ring-black/[0.02]">
                <MessageSquare className="h-9 w-9 text-zinc-200" />
              </div>
              <h3 className="text-xl font-bold tracking-tight text-zinc-900">Select a conversation</h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-500">
                Choose a session from the list to read the full transcript. {firstName}, your history stays in this
                workspace.
              </p>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
