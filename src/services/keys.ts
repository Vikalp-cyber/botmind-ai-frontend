import { api } from './api';

export interface APIKey {
  id: string;
  name: string;
  raw_key?: string | null;
  created_at?: string;
}

export const keysService = {
  getKeys: async (): Promise<APIKey[]> => {
    const response = await api.get('/api/v1/auth/api-keys');
    return response.data;
  },

  createKey: async (name: string): Promise<APIKey> => {
    const response = await api.post('/api/v1/auth/api-keys', { name });
    return response.data;
  },
};
