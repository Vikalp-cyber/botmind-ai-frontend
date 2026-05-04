import { api } from './api';

export interface ChatSession {
  session_id: string;
  created_at: string;
  last_activity?: string;
  title?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  created_at: string;
}

export interface PaginatedSessions {
  items: ChatSession[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
}

export const historyService = {
  getSessions: async (page = 1, limit = 20): Promise<PaginatedSessions> => {
    const response = await api.get('/api/v1/history/sessions', {
      params: { page, limit }
    });
    
    const rawData = response.data;
    let items: any[] = [];
    let total = 0;
    let totalPages = 1;

    if (Array.isArray(rawData)) {
      items = rawData;
      total = rawData.length;
    } else if (rawData && typeof rawData === 'object') {
      // If it's already paginated or wrapped in an object
      items = rawData.items || rawData.sessions || (Array.isArray(rawData) ? rawData : []);
      total = rawData.total || items.length;
      totalPages = rawData.total_pages || 1;
    }

    // Map API fields to our internal interface
    const mappedItems: ChatSession[] = items.map((item: any) => ({
      session_id: item.id || item.session_id,
      created_at: item.created_at,
      last_activity: item.last_activity_at || item.last_activity,
      title: item.title || item.external_id || `Session ${item.id?.substring(0, 8)}`,
    }));

    return {
      items: mappedItems,
      total,
      page,
      limit,
      total_pages: totalPages
    };
  },

  getSessionMessages: async (sessionId: string): Promise<ChatMessage[]> => {
    const response = await api.get(`/api/v1/history/sessions/${sessionId}`);
    const data = response.data;
    
    // Ensure we return an array
    const messages = Array.isArray(data) ? data : (data.messages || [data]);
    
    return messages.map((msg: any) => ({
      id: msg.id,
      role: msg.role,
      content: msg.content,
      created_at: msg.created_at,
    }));
  },
};
