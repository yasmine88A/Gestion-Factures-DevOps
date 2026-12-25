import { jsPDF } from 'jspdf';
import { autoTable } from 'jspdf-autotable';
import { formatCurrency } from './calculations';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { buildInvoiceQrDataUrl } from './qrcodeHelper';

const DEFAULT_EMETTEUR = {
  nom: 'Ma Société',
  adresse: '123 Avenue des Affaires',
  cp_ville: '20000 Casablanca',
  tel: '+212 5XX XX XX XX',
  email: 'contact@masociete.ma',
  site: 'www.masociete.ma',
  rc: 'RC: 12345 · ICE: 12345678900001',
  rib: 'MA64 011 0000 0000 0000 0000 00',
  banque: 'Banque Populaire',
};

const ACCENT_COLOR = [240, 180, 41];
const TEXT_COLOR = [30, 41, 59];
const LIGHT_TEXT = [100, 116, 139];

export function mapSettingsFromApi(settings) {
  if (!settings) return { ...DEFAULT_EMETTEUR };
  const rcIce = [settings.rc, settings.ice].filter(Boolean).join(' · ');
  return {
    nom: settings.nomSociete || DEFAULT_EMETTEUR.nom,
    adresse: settings.adresse || '',
    cp_ville: settings.cpVille || '',
    tel: settings.tel || '',
    email: settings.email || '',
    site: settings.site || '',
    rc: rcIce || DEFAULT_EMETTEUR.rc,
    rib: settings.rib || DEFAULT_EMETTEUR.rib,
    banque: settings.banque || DEFAULT_EMETTEUR.banque,
    logoUrl: settings.logoUrl || null,
  };
}

async function loadImageDataUrl(url) {
  if (!url) return null;
  try {
    const res = await fetch(url, { mode: 'cors' });
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

/**
 * @param {Object} facture
 * @param {Object} client
 * @param {Array} articles
 * @param {{ settings?: Object, signatureDataUrl?: string, qrDataUrl?: string, client?: Object }} options
 */
export async function generateInvoicePDF(facture, client, articles = [], options = {}) {
  const devise = facture.devise || 'MAD';
  const fmt = (amount) => formatCurrency(amount, devise);
  const emetteur = mapSettingsFromApi(options.settings);
  const signatureDataUrl = options.signatureDataUrl || facture.signature_data || null;
  let qrDataUrl = options.qrDataUrl;
  if (!qrDataUrl && facture.id) {
    qrDataUrl = await buildInvoiceQrDataUrl(facture, options.client ?? null);
  }

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  let y = 0;
  doc.setFillColor(...ACCENT_COLOR);
  doc.rect(0, 0, pageWidth, 4, 'F');
  y += 16;

  const logoData = await loadImageDataUrl(emetteur.logoUrl);
  if (logoData) {
    try {
      doc.addImage(logoData, 'PNG', 15, y - 4, 28, 14);
    } catch {
      /* ignore invalid logo */
    }
  }

  const safeNumero = facture.numero || 'FAC-XXXX';
  const dateStr = facture.date_creation
    ? format(
        typeof facture.date_creation === 'number'
          ? new Date(facture.date_creation)
          : facture.date_creation,
        'dd MMMM yyyy',
        { locale: fr }
      )
    : '—';

  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...ACCENT_COLOR);
  doc.text(emetteur.nom, logoData ? 48 : 15, y + 4);

  const blocRight = pageWidth - 15;
  const blocLeft = 120;
  doc.setFontSize(24);
  doc.setTextColor(...TEXT_COLOR);
  doc.text('FACTURE', blocRight, y + 4, { align: 'right' });
  y += 14;

  doc.setFontSize(9);
  doc.setTextColor(...LIGHT_TEXT);
  doc.setFont('helvetica', 'normal');
  doc.text('N°', blocLeft, y);
  doc.setTextColor(...TEXT_COLOR);
  doc.setFont('helvetica', 'bold');
  doc.text(safeNumero, blocRight, y, { align: 'right' });
  y += 7;

  doc.setTextColor(...LIGHT_TEXT);
  doc.setFont('helvetica', 'normal');
  doc.text('Date', blocLeft, y);
  doc.setTextColor(...TEXT_COLOR);
  doc.setFont('helvetica', 'bold');
  doc.text(dateStr, blocRight, y, { align: 'right' });

  y += 15;
  doc.setDrawColor(226, 232, 240);
  doc.line(15, y, pageWidth - 15, y);
  y += 10;

  const colWidth = (pageWidth - 30) / 2;
  doc.setFontSize(9);
  doc.setTextColor(...LIGHT_TEXT);
  doc.setFont('helvetica', 'bold');
  doc.text('ÉMETTEUR', 15, y);
  doc.text('FACTURÉ À', 15 + colWidth, y);
  y += 6;

  doc.setFontSize(10);
  doc.setTextColor(...TEXT_COLOR);
  doc.setFont('helvetica', 'bold');
  doc.text(emetteur.nom, 15, y);
  doc.setFont('helvetica', 'normal');
  doc.text(emetteur.adresse, 15, y + 5);
  doc.text(emetteur.cp_ville, 15, y + 10);
  doc.text(emetteur.tel, 15, y + 15);
  doc.text(emetteur.email, 15, y + 20);

  doc.setFont('helvetica', 'bold');
  doc.text(client?.nom || 'Client Anonyme', 15 + colWidth, y);
  doc.setFont('helvetica', 'normal');
  if (client?.adresse) {
    doc.text(doc.splitTextToSize(client.adresse, colWidth - 5), 15 + colWidth, y + 5);
  }
  let offsetY = y + 15;
  if (client?.email) {
    doc.text(client.email, 15 + colWidth, offsetY);
    offsetY += 5;
  }
  if (client?.tel) {
    doc.text(client.tel, 15 + colWidth, offsetY);
  }

  y = Math.max(y + 30, offsetY + 10);

  const lignes = (articles || []).map((a) => {
    const totalLigne =
      a.total_ligne ?? (a.qte || 0) * (a.prix_unitaire || 0) * (1 - ((a.remise || 0) / 100));
    return [
      a.designation || 'Désignation',
      String(a.qte || 0),
      fmt(a.prix_unitaire || 0),
      a.remise ? `${a.remise}%` : '-',
      fmt(totalLigne),
    ];
  });

  autoTable(doc, {
    startY: y,
    head: [['Description', 'Qté', 'Prix unitaire', 'Remise', 'Total']],
    body: lignes,
    theme: 'plain',
    headStyles: {
      fillColor: [248, 250, 252],
      textColor: LIGHT_TEXT,
      fontStyle: 'bold',
      fontSize: 9,
    },
    styles: { fontSize: 9, textColor: TEXT_COLOR, cellPadding: 5 },
    alternateRowStyles: { fillColor: [250, 250, 250] },
    columnStyles: {
      0: { cellWidth: 70 },
      1: { cellWidth: 15, halign: 'center' },
      2: { cellWidth: 35, halign: 'right' },
      3: { cellWidth: 20, halign: 'center' },
      4: { cellWidth: 40, halign: 'right', fontStyle: 'bold' },
    },
    margin: { left: 15, right: 15 },
  });

  y = doc.lastAutoTable.finalY + 15;

  const totalXOffset = pageWidth - 65;
  const valueXOffset = pageWidth - 15;

  doc.setFontSize(10);
  doc.setTextColor(...LIGHT_TEXT);
  doc.setFont('helvetica', 'normal');
  doc.text('Total HT', totalXOffset, y);
  doc.setTextColor(...TEXT_COLOR);
  doc.text(fmt(facture.total_ht || 0), valueXOffset, y, { align: 'right' });
  y += 7;

  doc.setTextColor(...LIGHT_TEXT);
  doc.text('TVA', totalXOffset, y);
  doc.setTextColor(...TEXT_COLOR);
  doc.text(fmt(facture.tva || 0), valueXOffset, y, { align: 'right' });
  y += 7;

  doc.setDrawColor(226, 232, 240);
  doc.line(totalXOffset, y, valueXOffset, y);
  y += 7;

  doc.setFillColor(241, 245, 249);
  doc.rect(totalXOffset - 5, y - 5, 60, 12, 'F');
  doc.setTextColor(...TEXT_COLOR);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('Total TTC', totalXOffset, y + 3);
  doc.setTextColor(...ACCENT_COLOR);
  doc.text(fmt(facture.total_ttc || 0), valueXOffset, y + 3, { align: 'right' });

  const tableEndY = doc.lastAutoTable.finalY;
  const statutLabels = { EN_ATTENTE: 'En attente', PAYEE: 'Payée', REJETEE: 'Rejetée' };
  const statut = statutLabels[facture.statut] || facture.statut || '—';

  let statutColor = LIGHT_TEXT;
  if (facture.statut === 'PAYEE') statutColor = [34, 197, 94];
  if (facture.statut === 'REJETEE') statutColor = [239, 68, 68];
  if (facture.statut === 'EN_ATTENTE') statutColor = [245, 158, 11];

  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...statutColor);
  doc.text(`Statut : ${statut.toUpperCase()}`, 15, tableEndY + 15);

  const sigX = pageWidth - 70;
  const sigY = tableEndY + 12;
  doc.setFontSize(8);
  doc.setTextColor(...LIGHT_TEXT);
  doc.setFont('helvetica', 'normal');
  doc.text('Signature', sigX, sigY);

  if (signatureDataUrl) {
    try {
      doc.addImage(signatureDataUrl, 'PNG', sigX, sigY + 2, 50, 18);
      if (facture.signed_at) {
        const signedDate = format(new Date(facture.signed_at), 'dd/MM/yyyy', { locale: fr });
        doc.setFontSize(7);
        doc.setTextColor(...LIGHT_TEXT);
        doc.text(`Signé électroniquement le ${signedDate}`, sigX, sigY + 24);
      }
    } catch {
      doc.rect(sigX, sigY + 2, 50, 18, 'S');
    }
  } else {
    doc.setDrawColor(226, 232, 240);
    doc.rect(sigX, sigY + 2, 50, 18, 'S');
  }

  let bottomY = pageHeight - 35;
  doc.setFontSize(9);
  doc.setTextColor(...TEXT_COLOR);
  doc.setFont('helvetica', 'bold');
  doc.text('Informations de paiement :', 15, bottomY - 10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...LIGHT_TEXT);
  doc.text(`Banque : ${emetteur.banque}`, 15, bottomY - 5);
  doc.text(`RIB : ${emetteur.rib}`, 15, bottomY);

  if (qrDataUrl) {
    try {
      doc.addImage(qrDataUrl, 'PNG', pageWidth - 38, pageHeight - 48, 28, 28);
      doc.setFontSize(7);
      doc.setTextColor(...LIGHT_TEXT);
      doc.text('Infos JSON', pageWidth - 24, pageHeight - 18, { align: 'center' });
    } catch {
      /* ignore */
    }
  }

  doc.setDrawColor(226, 232, 240);
  doc.line(15, pageHeight - 20, pageWidth - 15, pageHeight - 20);
  doc.setFontSize(8);
  doc.setTextColor(...LIGHT_TEXT);
  const footerText = `${emetteur.nom} - ${emetteur.rc} | ${emetteur.site}`;
  doc.text(footerText, pageWidth / 2, pageHeight - 12, { align: 'center' });
  doc.text(
    'Merci pour votre confiance.',
    pageWidth / 2,
    pageHeight - 8,
    { align: 'center' }
  );

  doc.save(`Facture_${safeNumero.replace(/\s/g, '-')}.pdf`);
}
