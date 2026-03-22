const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';
const TOKEN_KEY = 'tm_access_token';

let onAuthExpired = null;

export function setAuthExpiredHandler(handler) {
  onAuthExpired = handler;
}

async function request(url, options = {}) {
  const token = localStorage.getItem(TOKEN_KEY);
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${url}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    if ((response.status === 401 || response.status === 403) && !url.startsWith('/auth/')) {
      if (onAuthExpired) onAuthExpired();
      throw new Error('Session expired. Please log in again.');
    }
    const body = await response.json().catch(() => null);
    const message = body?.message || response.statusText;
    throw new Error(message);
  }

  const text = await response.text();
  if (!text) return null;
  const json = JSON.parse(text);
  // Auto-unwrap ApiResponse<T> wrapper: { status, message, data }
  if (json && typeof json === 'object' && 'status' in json && 'data' in json) {
    return json.data;
  }
  return json;
}

export function get(url) {
  return request(url);
}

export function post(url, data) {
  return request(url, { method: 'POST', body: JSON.stringify(data) });
}

export function put(url, data) {
  return request(url, { method: 'PUT', body: JSON.stringify(data) });
}

export function patch(url, data) {
  return request(url, { method: 'PATCH', body: JSON.stringify(data) });
}

export function del(url) {
  return request(url, { method: 'DELETE' });
}

export default request;
