import QRCode from 'qrcode';

/**
 * Contenu JSON encodé dans le QR (lu par n'importe quel scanner).
 */
export function buildFactureQrJson(facture, client = null) {
  const payload = {
    type: 'FACTURE',
    id: facture.id,
    numero: facture.numero,
    statut: facture.statut,
    date_creation: facture.date_creation ?? null,
    total_ht: facture.total_ht,
    tva: facture.tva,
    total_ttc: facture.total_ttc,
    methode_calcul: facture.methode_calcul,
    client_nom: client?.nom ?? null,
    client_email: client?.email ?? null,
  };
  return JSON.stringify(payload);
}

export function getFactureQrText(facture, client = null) {
  if (facture.qr_payload && typeof facture.qr_payload === 'string') {
    try {
      JSON.parse(facture.qr_payload);
      return facture.qr_payload;
    } catch {
      /* regénérer */
    }
  }
  return buildFactureQrJson(facture, client);
}

/**
 * @param {Object} facture
 * @param {Object|null} client
 * @returns {Promise<string>} data URL PNG
 */
export async function buildInvoiceQrDataUrl(facture, client = null) {
  const json = getFactureQrText(facture, client);
  return QRCode.toDataURL(json, {
    width: 200,
    margin: 1,
    errorCorrectionLevel: 'M',
  });
}
