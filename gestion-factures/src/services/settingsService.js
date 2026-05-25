import { apiRequest } from './apiClient';

export async function getSettings() {
  return apiRequest('/settings');
}

export async function updateSettings(data) {
  return apiRequest('/settings', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}
