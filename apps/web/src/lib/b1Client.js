/**
 * B1 API Client
 * Thin fetch wrapper for all backend API calls.
 * Reads JWT from sessionStorage (set by AuthContext on login).
 */
const API_BASE = import.meta.env.VITE_API_URL || '/api';

const getToken = () => sessionStorage.getItem('b1_token');

const request = async (endpoint, options = {}) => {
  const url = `${API_BASE}${endpoint}`;
  const token = getToken();

  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  // 401: token expired or invalid — force reload to /login
  if (response.status === 401) {
    sessionStorage.removeItem('b1_token');
    sessionStorage.removeItem('b1_user');
    window.location.replace('/login');
    return;
  }

  if (!response.ok) {
    let errorMsg = `HTTP ${response.status}`;
    try {
      const data = await response.json();
      errorMsg = data.message || data.error || errorMsg;
    } catch {
      errorMsg = await response.text() || errorMsg;
    }
    throw new Error(errorMsg);
  }

  return response.json();
};

export const b1Client = {
  get:    (endpoint)        => request(endpoint),
  post:   (endpoint, body)  => request(endpoint, { method: 'POST',   body: JSON.stringify(body) }),
  patch:  (endpoint, body)  => request(endpoint, { method: 'PATCH',  body: JSON.stringify(body) }),
  delete: (endpoint)        => request(endpoint, { method: 'DELETE' }),
};

// ── Entity-specific API helpers ──────────────────────────────────────────────
export const api = {
  dashboard: {
    getKPIs:        ()              => b1Client.get('/dashboard/kpi'),
    getSalesChart:  (period = 'month') => b1Client.get(`/dashboard/sales-chart?period=${period}`),
  },
  orders: {
    list:   (params = '')   => b1Client.get(`/orders${params}`),
    get:    (id)            => b1Client.get(`/orders/${id}`),
    create: (data)          => b1Client.post('/orders', data),
    update: (id, data)      => b1Client.patch(`/orders/${id}`, data),
    close:  (id)            => b1Client.post(`/orders/${id}/close`),
  },
  customers: {
    list:   (params = '')   => b1Client.get(`/customers${params}`),
    get:    (cardCode)      => b1Client.get(`/customers/${cardCode}`),
  },
  items: {
    list:     (params = '') => b1Client.get(`/items${params}`),
    get:      (itemCode)    => b1Client.get(`/items/${itemCode}`),
    lowStock: ()            => b1Client.get('/items/alerts/low-stock'),
  },
  reports: {
    salesBySalesperson: (startDate, endDate) =>
      b1Client.get(`/reports/sales-by-salesperson?startDate=${startDate}&endDate=${endDate}`),
    topCustomers: (limit = 10) =>
      b1Client.get(`/reports/top-customers?limit=${limit}`),
  },
  financials: {
    getProfitAndLoss: () => b1Client.get('/financials/pl'),
  },
};
