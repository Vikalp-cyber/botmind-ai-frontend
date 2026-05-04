import { api } from './api';

export interface KnowledgeDocument {
  id: string;
  title: string;
  source_type: string;
  status: string;
  chunk_count: number;
  created_at: string;
}

export interface TextIngestPayload {
  title: string;
  text: string;
}

export interface UrlIngestPayload {
  title: string;
  url: string;
}

export const knowledgeService = {
  getDocuments: async (): Promise<KnowledgeDocument[]> => {
    const response = await api.get('/api/v1/knowledge-base');
    return response.data;
  },

  ingestText: async (payload: TextIngestPayload): Promise<KnowledgeDocument> => {
    const response = await api.post('/api/v1/knowledge-base/text', payload);
    return response.data;
  },

  ingestUrl: async (payload: UrlIngestPayload): Promise<KnowledgeDocument> => {
    const response = await api.post('/api/v1/knowledge-base/url', payload);
    return response.data;
  },

  ingestFile: async (title: string, file: File): Promise<KnowledgeDocument> => {
    const formData = new FormData();
    formData.append('title', title);
    formData.append('file', file);
    
    const response = await api.post('/api/v1/knowledge-base/file', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};
