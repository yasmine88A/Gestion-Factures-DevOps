import { apiRequest } from './apiClient';

export async function getUserDashboardStats() {
  return apiRequest('/dashboard/user/stats');
}

export async function getAdminDashboardStats() {
  return apiRequest('/dashboard/admin/stats');
}

export async function getMonthlyRevenueChart() {
  return apiRequest('/dashboard/admin/charts/monthly-revenue');
}

export async function getInvoicesByStatusChart() {
  return apiRequest('/dashboard/admin/charts/invoices-by-status');
}

export async function getInvoicesTrendChart() {
  return apiRequest('/dashboard/admin/charts/invoices-trend');
}
