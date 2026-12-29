import api from './api';

export const modelService = {
  async getModelInsights() {
    const { data } = await api.get('/api/insights/models');
    return data;
  },
};