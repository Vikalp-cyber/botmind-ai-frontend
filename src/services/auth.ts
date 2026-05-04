import { api } from './api';

export interface LoginPayload {
  tenant_slug: string;
  email: string;
  password?: string; // Optional if we support magic link, but required in spec
}

export interface SignupPayload {
  tenant_name: string;
  tenant_slug: string;
  full_name: string;
  email: string;
  password?: string;
}

export const authService = {
  login: async (data: LoginPayload) => {
    const response = await api.post('/api/v1/auth/login', data);
    return response.data;
  },

  signup: async (data: SignupPayload) => {
    const response = await api.post('/api/v1/auth/signup', data);
    return response.data;
  },

  getMe: async () => {
    const response = await api.get('/api/v1/auth/me');
    return response.data;
  },
};
