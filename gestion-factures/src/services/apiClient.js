/**
 * Client HTTP vers l'API Spring Boot (V2).
 * Phase 2 : ajouter le token Firebase dans getAuthHeaders().
 */

/**
 * En dev : même origine que Vite + proxy /api → Spring (scan QR depuis téléphone OK).
 * En prod : VITE_API_BASE_URL obligatoire.
 */
function resolveApiBase() {
  if (import.meta.env.VITE_API_BASE_URL) {
    return import.meta.env.VITE_API_BASE_URL.replace(/\/$/, '');
  }
  if (import.meta.env.DEV && typeof window !== 'undefined') {
    return `${window.location.origin}/api/v1`;
  }
  return 'http://localhost:8080/api/v1';
}

function resolveRootBase() {
  const api = resolveApiBase();
  return api.replace(/\/api\/v1\/?$/, '') || 'http://localhost:8080';
}

export function getApiBaseUrl() {
  return resolveApiBase();
}

export function getRootBaseUrl() {
  return resolveRootBase();
}

/**
 * Headers d'authentification — Phase 2 : idToken Firebase
 * @returns {Promise<Record<string, string>>}
 */
export async function getAuthHeaders() {
  const headers = { Accept: 'application/json' };
  if (typeof window !== 'undefined' && window.__getFirebaseIdToken) {
    const token = await window.__getFirebaseIdToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }
  if (typeof window !== 'undefined') {
    const companyId = localStorage.getItem('activeCompanyId');
    if (companyId) headers['X-Company-Id'] = companyId;
  }
  return headers;
}

/**
 * @param {string} path - ex. '/categories' ou '/health' (health utilise root)
 * @param {RequestInit} options
 * @param {{ useRoot?: boolean }} config
 */
export async function apiRequest(path, options = {}, config = {}) {
  const base = config.useRoot ? resolveRootBase() : resolveApiBase();
  const url = `${base}${path.startsWith('/') ? path : `/${path}`}`;

  const headers = {
  ...(options.body && !(options.body instanceof FormData)
    ? { 'Content-Type': 'application/json' }
    : {}),
    ...(await getAuthHeaders()),
    ...options.headers,
  };

  const response = await fetch(url, { ...options, headers });

  if (response.status === 401 && typeof window !== 'undefined') {
    const error = new Error('Session expirée ou non authentifié');
    error.status = 401;
    throw error;
  }

  if (!response.ok) {
    let message = `HTTP ${response.status}`;
    try {
      const err = await response.json();
      message = err.message || message;
    } catch {
      /* ignore */
    }
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  if (response.status === 204) return null;

  const contentType = response.headers.get('content-type');
  if (contentType?.includes('application/json')) {
    return response.json();
  }
  return response.text();
}

/** Santé API — GET /api/health */
export async function checkApiHealth() {
  const base = getRootBaseUrl();
  const response = await fetch(`${base}/api/health`, {
    headers: await getAuthHeaders(),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

/** Test Phase 1 — catégories seed */
export async function getCategoriesFromApi() {
  return apiRequest('/categories');
}

/**
 * Télécharge un fichier (Excel, etc.)
 * @param {string} path
 * @param {Record<string, string>} queryParams
 */
export async function downloadFile(path, queryParams = {}) {
  const base = resolveApiBase();
  const qs = new URLSearchParams(queryParams).toString();
  const url = `${base}${path.startsWith('/') ? path : `/${path}`}${qs ? `?${qs}` : ''}`;

  const response = await fetch(url, { headers: await getAuthHeaders() });
  if (!response.ok) {
    throw new Error(`Export échoué (HTTP ${response.status})`);
  }
  const blob = await response.blob();
  const disposition = response.headers.get('Content-Disposition');
  let filename = 'export.xlsx';
  const match = disposition?.match(/filename="?([^";\n]+)"?/);
  if (match?.[1]) filename = match[1];
  return { blob, filename };
}
