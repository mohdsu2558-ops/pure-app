const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';
export const ASSET_BASE = API_BASE.replace(/\/api\/?$/, '');

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  let data;
  try {
    data = await res.json();
  } catch {
    data = {};
  }

  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  // Auth
  register: (payload) => request('/auth/register', { method: 'POST', body: payload }),
  login: (payload) => request('/auth/login', { method: 'POST', body: payload }),
  me: (token) => request('/auth/me', { token }),
  changePassword: (payload, token) => request('/auth/change-password', { method: 'POST', body: payload, token }),

  // Products
  getProducts: (category) => request(`/products${category ? `?category=${category}` : ''}`),
  getProduct: (id) => request(`/products/${id}`),
  createProduct: (payload, token) => request('/products', { method: 'POST', body: payload, token }),
  updateProduct: (id, payload, token) => request(`/products/${id}`, { method: 'PUT', body: payload, token }),
  toggleStock: (id, in_stock, token) => request(`/products/${id}/stock`, { method: 'PATCH', body: { in_stock }, token }),
  deleteProduct: (id, token) => request(`/products/${id}`, { method: 'DELETE', token }),

  // Orders
  placeOrder: (payload, token) => request('/orders', { method: 'POST', body: payload, token }),
  myOrders: (token) => request('/orders/mine', { token }),
  allOrders: (token) => request('/orders', { token }),
  updateOrder: (id, payload, token) => request(`/orders/${id}`, { method: 'PATCH', body: payload, token }),

  // Uploads
  uploadImage: async (file, token) => {
    const formData = new FormData();
    formData.append('image', file);
    const res = await fetch(`${API_BASE}/uploads`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Upload failed');
    return data; // { url }
  },
};
