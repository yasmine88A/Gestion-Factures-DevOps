import { apiRequest } from './apiClient';

export async function getCategories() {
  return apiRequest('/categories');
}

export async function getCategoryById(id) {
  return apiRequest(`/categories/${id}`);
}

export async function addCategory(data) {
  return apiRequest('/categories', {
    method: 'POST',
    body: JSON.stringify({ nom: data.nom, tauxTva: data.tauxTva }),
  });
}

export async function updateCategory(id, data) {
  return apiRequest(`/categories/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ nom: data.nom, tauxTva: data.tauxTva }),
  });
}

export async function deleteCategory(id) {
  return apiRequest(`/categories/${id}`, { method: 'DELETE' });
}
