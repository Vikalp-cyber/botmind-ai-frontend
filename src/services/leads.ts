import { api } from './api';

export interface Lead {
  id: string;
  session_id: string | null;
  name: string | null;
  email: string | null;
  phone: string | null;
  tag: string;
  created_at: string;
}

export interface PaginatedLeads {
  items: Lead[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
}

export const leadsService = {
  getLeads: async (page = 1, limit = 20): Promise<PaginatedLeads> => {
    const response = await api.get('/api/v1/leads', {
      params: { page, limit }
    });
    
    const data = response.data;
    
    // Normalize response: API might return an array or a paginated object
    if (Array.isArray(data)) {
      return {
        items: data,
        total: data.length,
        page,
        limit,
        total_pages: 1
      };
    }
    
    return {
      items: data.items || data.leads || [],
      total: data.total || 0,
      page: data.page || page,
      limit: data.limit || limit,
      total_pages: data.total_pages || 1
    };
  },
};
