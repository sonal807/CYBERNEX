import api from './api';

export const reportService = {
  async getSummary() {
    const { data } = await api.get('/api/reports/summary');
    return data;
  },

  async downloadPdf() {
    const response = await api.get('/api/reports/pdf', {
      responseType: 'blob',
    });

    return response.data;
  },
};