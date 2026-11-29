// Cliente simples para a API do baldUp
// Online o site e a API ficam no mesmo endereço, então basta "/api".
const BASE_URL = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? '/api' : 'http://localhost:3001/api');

export function getToken() {
  try { return localStorage.getItem('baldup_token'); } catch { return null; }
}

export function setToken(token) {
  try {
    if (token) localStorage.setItem('baldup_token', token);
    else localStorage.removeItem('baldup_token');
  } catch { /* navegador sem storage */ }
}

async function request(path, options) {
  let res;
  try {
    res = await fetch(`${BASE_URL}${path}`, options);
  } catch {
    throw new Error('Não consegui falar com o servidor. O backend está rodando?');
  }
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && getToken()) {
    setToken(null);
    window.dispatchEvent(new Event('baldup:logout'));
  }
  if (!res.ok) throw new Error(data.error || 'Erro inesperado');
  return data;
}

function authHeader() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export function api(path, { method = 'GET', body } = {}) {
  return request(path, {
    method,
    headers: { 'Content-Type': 'application/json', ...authHeader() },
    body: body ? JSON.stringify(body) : undefined,
  });
}

// Envia uma imagem e devolve a URL pública dela
export async function uploadImage(file) {
  if (file.size > 5 * 1024 * 1024) throw new Error('Imagem muito grande (máx. 5 MB).');
  const form = new FormData();
  form.append('file', file);
  const { url } = await request('/upload', { method: 'POST', headers: authHeader(), body: form });
  return url;
}
