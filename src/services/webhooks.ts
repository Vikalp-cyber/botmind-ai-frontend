import { api } from './api';

export interface WebhookEndpoint {
  id: string;
  provider: string;
  url: string;
  is_active: boolean;
  created_at: string;
}

export interface WebhookCreatePayload {
  provider: string;
  url: string;
  secret?: string | null;
}

export const webhooksService = {
  getEndpoints: async (): Promise<WebhookEndpoint[]> => {
    const response = await api.get('/api/v1/webhooks/endpoints');
    return response.data;
  },

  createEndpoint: async (payload: WebhookCreatePayload): Promise<WebhookEndpoint> => {
    const response = await api.post('/api/v1/webhooks/endpoints', payload);
    return response.data;
  },

  testWebhook: async (): Promise<void> => {
    await api.post('/api/v1/webhooks/dispatch-test');
  },
};
