import api from './api';

export const dashboardService = {
  async getStats() {
    const { data } = await api.get('/api/dashboard/stats');
    return data;
  },

  async getRecentScans(limit = 8) {
    const { data } = await api.get('/api/dashboard/recent-scans', {
      params: { limit },
    });
    return data;
  },
};