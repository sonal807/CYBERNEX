import api from './api';

export const scanService = {
  async scanUrl(url) {
    const { data } = await api.post('/api/url/scan', { url });
    return data;
  },

  async scanEmail(subject, body) {
    const { data } = await api.post('/api/email/scan', {
      subject,
      body,
    });
    return data;
  },

  async getHistory(params = {}) {
    const { data } = await api.get('/api/history', {
      params,
    });
    return data;
  },

  async getScanById(scanId) {
    const { data } = await api.get(`/api/history/${scanId}`);
    return data;
  },
};