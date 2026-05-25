import { apiRequest } from './apiClient';

export async function getArticles(categorieId = null) {
  const q = categorieId != null && categorieId !== ''
    ? `?categorieId=${encodeURIComponent(categorieId)}`
    : '';
  return apiRequest(`/articles${q}`);
}

export async function getArticleById(id) {
  return apiRequest(`/articles/${id}`);
}

export async function addArticle(data) {
  return apiRequest('/articles', {
    method: 'POST',
    body: JSON.stringify({
      designation: data.designation,
      prix_unitaire: data.prix_unitaire,
      categorie_id: String(data.categorie_id),
    }),
  });
}

export async function updateArticle(id, data) {
  return apiRequest(`/articles/${id}`, {
    method: 'PUT',
    body: JSON.stringify({
      designation: data.designation,
      prix_unitaire: data.prix_unitaire,
      categorie_id: String(data.categorie_id),
    }),
  });
}

export async function deleteArticle(id) {
  return apiRequest(`/articles/${id}`, { method: 'DELETE' });
}
