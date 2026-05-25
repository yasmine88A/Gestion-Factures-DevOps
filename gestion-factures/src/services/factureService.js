import { apiRequest, downloadFile } from './apiClient';

export async function getFactures() {
  return apiRequest('/factures');
}

export async function getFactureById(id) {
  return apiRequest(`/factures/${id}`);
}

export async function getNextInvoiceNumber() {
  const res = await apiRequest('/factures/next-numero');
  return res.numero;
}

export async function previewFacture(data) {
  return apiRequest('/factures/preview', {
    method: 'POST',
    body: JSON.stringify(mapFactureBody(data)),
  });
}

export async function createFacture(data) {
  return apiRequest('/factures', {
    method: 'POST',
    body: JSON.stringify(mapFactureBody(data)),
  });
}

export async function updateFacture(id, data) {
  return apiRequest(`/factures/${id}`, {
    method: 'PUT',
    body: JSON.stringify(mapFactureBody(data)),
  });
}

export async function deleteFacture(id) {
  return apiRequest(`/factures/${id}`, { method: 'DELETE' });
}

export async function sendFactureByEmail(id) {
  return apiRequest(`/factures/${id}/send-email`, { method: 'POST' });
}

export async function getArchiveByYear(year) {
  return apiRequest(`/factures/archive/${year}`);
}

export async function exportArchiveExcel(year) {
  const { blob, filename } = await downloadFile(`/factures/archive/${year}/export`);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export async function validateFacture(id) {
  return apiRequest(`/factures/${id}/validate`, { method: 'PATCH' });
}

export async function rejectFacture(id, motif) {
  return apiRequest(`/factures/${id}/reject`, {
    method: 'PATCH',
    body: JSON.stringify({ motif: motif || '' }),
  });
}

export async function saveSignature(id, signatureData) {
  return apiRequest(`/factures/${id}/signature`, {
    method: 'PATCH',
    body: JSON.stringify({ signatureData }),
  });
}

export async function exportFacturesExcel(params = {}) {
  const query = {};
  if (params.from != null) query.from = String(params.from);
  if (params.to != null) query.to = String(params.to);
  if (params.statut) query.statut = params.statut;
  const { blob, filename } = await downloadFile('/factures/export', query);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export async function updatePayment(id, payload) {
  const body = {};
  if (payload.date_depot != null) body.date_depot = payload.date_depot;
  if (payload.type_virement != null) body.type_virement = payload.type_virement;
  if (payload.statut != null) body.statut = payload.statut;
  if (payload.date_encaissement != null) body.date_encaissement = payload.date_encaissement;
  return apiRequest(`/factures/${id}/payment`, {
    method: 'PATCH',
    body: JSON.stringify(body),
  });
}

function mapFactureBody(data) {
  const body = {
    client_id: data.client_id,
    methode_calcul: data.methode_calcul,
    remise_globale: data.remise_globale ?? 0,
    date_creation: data.date_creation ?? undefined,
    articles: (data.articles || []).map((a) => ({
      article_id: a.article_id || undefined,
      designation: a.designation,
      qte: Number(a.qte),
      prix_unitaire: Number(a.prix_unitaire),
      remise: a.remise != null ? Number(a.remise) : 0,
      categorie_id: a.categorie_id || undefined,
    })),
  };
  if (data.devise) body.devise = data.devise;
  if (data.taux_change != null && data.taux_change !== '') {
    body.taux_change = Number(data.taux_change);
  }
  return body;
}
