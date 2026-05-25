import { apiRequest } from './apiClient';

/** Profil Mongo + rôle (USER | ADMIN) */
export async function fetchMe() {
  return apiRequest('/users/me');
}

/** Synchroniser le nom après inscription Firebase */
export async function syncUserProfile({ nom }) {
  return apiRequest('/users', {
    method: 'POST',
    body: JSON.stringify({ nom }),
  });
}

/** Test accès admin (Phase 2) */
export async function adminPing() {
  return apiRequest('/admin/ping');
}
