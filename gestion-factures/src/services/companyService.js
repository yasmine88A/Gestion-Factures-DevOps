import { apiRequest } from './apiClient';

export async function getCompanies() {
  return apiRequest('/companies');
}

export async function getCompanyById(id) {
  return apiRequest(`/companies/${id}`);
}

export async function createCompany(data) {
  return apiRequest('/companies', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateCompany(id, data) {
  return apiRequest(`/companies/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function deleteCompany(id) {
  return apiRequest(`/companies/${id}`, { method: 'DELETE' });
}

export async function setActiveCompany(companyId) {
  return apiRequest('/users/me/active-company', {
    method: 'PATCH',
    body: JSON.stringify({ company_id: companyId }),
  });
}
