import { apiRequest } from './apiClient';

export async function getClients() {
  return apiRequest('/clients');
}

export async function getClientById(id) {
  return apiRequest(`/clients/${id}`);
}

export async function addClient(data) {
  return apiRequest('/clients', {
    method: 'POST',
    body: JSON.stringify({
      nom: data.nom,
      email: data.email,
      tel: data.tel,
      adresse: data.adresse,
    }),
  });
}

export async function updateClient(id, data) {
  return apiRequest(`/clients/${id}`, {
    method: 'PUT',
    body: JSON.stringify({
      nom: data.nom,
      email: data.email,
      tel: data.tel,
      adresse: data.adresse,
    }),
  });
}

export async function deleteClient(id) {
  return apiRequest(`/clients/${id}`, { method: 'DELETE' });
}
