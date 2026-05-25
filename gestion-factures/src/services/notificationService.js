import { apiRequest } from './apiClient';

export async function getNotifications() {
  return apiRequest('/notifications');
}

export async function getUnreadCount() {
  const res = await apiRequest('/notifications/unread-count');
  return res.count ?? 0;
}

export async function markAsRead(id) {
  return apiRequest(`/notifications/${id}/read`, { method: 'PATCH' });
}

export async function markAllAsRead() {
  return apiRequest('/notifications/read-all', { method: 'PATCH' });
}
