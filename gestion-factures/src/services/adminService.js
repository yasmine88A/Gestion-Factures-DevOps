import { apiRequest } from './apiClient';

export async function getUsers() {
  return apiRequest('/admin/users');
}
