import api from './api';

export const authService = {
  async login(payload) {
    const { data } = await api.post('/api/auth/login', payload);

    if (data.access_token) {
      localStorage.setItem('cybernex_access_token', data.access_token);
    }

    return data;
  },

  async register(payload) {
    const { data } = await api.post('/api/auth/register', payload);
    return data;
  },

  async verifyEmail(token) {
    const { data } = await api.post('/api/auth/verify-email', { token });
    return data;
  },

  async resendVerification(email) {
    const { data } = await api.post('/api/auth/resend-verification', {
      email,
    });
    return data;
  },

  async me() {
    const { data } = await api.get('/api/auth/me');
    return data;
  },

  async logout() {
    try {
      const { data } = await api.post('/api/auth/logout');
      return data;
    } finally {
      localStorage.removeItem('cybernex_access_token');
    }
  },

  async forgotPassword(email) {
    const { data } = await api.post('/api/auth/forgot-password', {
      email,
    });
    return data;
  },

  async resetPassword(token, new_password) {
    const { data } = await api.post('/api/auth/reset-password', {
      token,
      new_password,
    });
    return data;
  },

  async googleStatus() {
    const { data } = await api.get('/api/auth/google/status');
    return data;
  },

  googleLogin() {
    window.location.href = `${api.defaults.baseURL}/api/auth/google/login`;
  },
};