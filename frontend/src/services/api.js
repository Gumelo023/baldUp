// Cliente simples para a API do baldUp
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export function getToken() {
  return localStorage.getItem('baldup_token');
}

export function setToken(token) {
  if (token) localStorage.setItem('baldup_token', token);
  else localStorage.removeItem('baldup_token');
}

export async function api(path, { method = 'GET', body } = {}) {
  const token = getToken();
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Erro inesperado');
  return data;
}
