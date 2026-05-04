import { api } from './api';

export interface DailyUsage {
  date: string;
  requests: number;
  tokens: number;
}

export interface UsageSummary {
  total_requests: number;
  prompt_tokens: number;
  completion_tokens: number;
  total_cost: number;
  cache_hits: number;
  history?: DailyUsage[]; // Optional for charting
}

export const usageService = {
  getSummary: async (): Promise<UsageSummary> => {
    const response = await api.get('/api/v1/usage/summary');
    return response.data;
  },
};
