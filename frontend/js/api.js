/**
 * SecurePay - API Integration Layer
 * Handles all HTTP communication with the backend.
 * The Cybersecurity Analyst owns the backend; this layer consumes it.
 */

const API = (() => {
  // Base URL - update when backend is deployed
  const BASE_URL = 'http://localhost:3000/api';

  // ─── Token Management ────────────────────────────
  const TokenStore = {
    get access()  { return sessionStorage.getItem('sp_access_token');  },
    get refresh() { return sessionStorage.getItem('sp_refresh_token'); },
    set(access, refresh) {
      sessionStorage.setItem('sp_access_token',  access);
      if (refresh) sessionStorage.setItem('sp_refresh_token', refresh);
    },
    clear() {
      sessionStorage.removeItem('sp_access_token');
      sessionStorage.removeItem('sp_refresh_token');
      sessionStorage.removeItem('sp_user');
    }
  };

  // ─── User State ──────────────────────────────────
  const UserStore = {
    get()     { try { return JSON.parse(sessionStorage.getItem('sp_user') || 'null'); } catch { return null; } },
    set(user) { sessionStorage.setItem('sp_user', JSON.stringify(user)); },
    clear()   { sessionStorage.removeItem('sp_user'); }
  };

  // ─── HTTP Helper ─────────────────────────────────
  async function request(endpoint, options = {}) {
    const url = `${BASE_URL}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers
    };

    // Attach Bearer token if available
    if (TokenStore.access) {
      headers['Authorization'] = `Bearer ${TokenStore.access}`;
    }

    const config = {
      ...options,
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined
    };

    let response;
    try {
      response = await fetch(url, config);
    } catch (err) {
      throw new APIError('Network error. Please check your connection.', 0);
    }

    // Try token refresh on 401
    if (response.status === 401 && TokenStore.refresh) {
      const refreshed = await refreshAccessToken();
      if (refreshed) {
        headers['Authorization'] = `Bearer ${TokenStore.access}`;
        response = await fetch(url, { ...config, headers });
      } else {
        TokenStore.clear();
        window.location.href = '../index.html';
        return;
      }
    }

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new APIError(data.message || `Request failed (${response.status})`, response.status, data);
    }

    return data;
  }

  async function refreshAccessToken() {
    try {
      const res = await fetch(`${BASE_URL}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken: TokenStore.refresh })
      });
      if (!res.ok) return false;
      const data = await res.json();
      TokenStore.set(data.accessToken, data.refreshToken);
      return true;
    } catch {
      return false;
    }
  }

  // ─── Custom Error ────────────────────────────────
  class APIError extends Error {
    constructor(message, status, data = {}) {
      super(message);
      this.name = 'APIError';
      this.status = status;
      this.data = data;
    }
  }

  // ─── Auth Endpoints ──────────────────────────────
  const Auth = {
    async register(payload) {
      return request('/auth/register', { method: 'POST', body: payload });
    },
    async login(payload) {
      const data = await request('/auth/login', { method: 'POST', body: payload });
      if (data.accessToken) {
        TokenStore.set(data.accessToken, data.refreshToken);
        UserStore.set(data.user);
      }
      return data;
    },
    async logout() {
      try { await request('/auth/logout', { method: 'POST' }); } catch {}
      TokenStore.clear();
      window.location.href = '../index.html';
    },
    async verifyOtp(payload) {
      const data = await request('/auth/verify-otp', { method: 'POST', body: payload });
      if (data.accessToken) {
        TokenStore.set(data.accessToken, data.refreshToken);
        UserStore.set(data.user);
      }
      return data;
    },
    async requestPasswordReset(email) {
      return request('/auth/forgot-password', { method: 'POST', body: { email } });
    },
    async resetPassword(payload) {
      return request('/auth/reset-password', { method: 'POST', body: payload });
    },
    isAuthenticated() {
      return !!TokenStore.access;
    },
    currentUser() {
      return UserStore.get();
    }
  };

  // ─── Wallet Endpoints ────────────────────────────
  const Wallet = {
    async getBalance() {
      return request('/wallet/balance');
    },
    async getDetails() {
      return request('/wallet');
    }
  };

  // ─── Transaction Endpoints ───────────────────────
  const Transactions = {
    async send(payload) {
      return request('/transactions/send', { method: 'POST', body: payload });
    },
    async getHistory(params = {}) {
      const query = new URLSearchParams(params).toString();
      return request(`/transactions?${query}`);
    },
    async getById(id) {
      return request(`/transactions/${id}`);
    }
  };

  // ─── User / Profile Endpoints ────────────────────
  const User = {
    async getProfile() {
      return request('/user/profile');
    },
    async updateProfile(payload) {
      return request('/user/profile', { method: 'PATCH', body: payload });
    },
    async changePassword(payload) {
      return request('/user/change-password', { method: 'POST', body: payload });
    },
    async setup2FA() {
      return request('/user/2fa/setup', { method: 'POST' });
    },
    async confirm2FA(token) {
      return request('/user/2fa/confirm', { method: 'POST', body: { token } });
    },
    async disable2FA(token) {
      return request('/user/2fa/disable', { method: 'POST', body: { token } });
    },
    async getRecipients() {
      return request('/user/recipients');
    }
  };

  // ─── Analytics Endpoints ─────────────────────────
  const Analytics = {
    async getSummary(period = '30d') {
      return request(`/analytics/summary?period=${period}`);
    },
    async getSpendingByCategory(period = '30d') {
      return request(`/analytics/categories?period=${period}`);
    },
    async getMonthlyTrend() {
      return request('/analytics/monthly-trend');
    }
  };

  // Public API
  return {
    Auth,
    Wallet,
    Transactions,
    User,
    Analytics,
    TokenStore,
    UserStore,
    APIError
  };
})();

// Freeze to prevent accidental mutation
Object.freeze(API);
