package ma.facturation.service;

import com.lowagie.text.Chunk;
import com.lowagie.text.Document;
import com.lowagie.text.Element;
import com.lowagie.text.Font;
import com.lowagie.text.FontFactory;
import com.lowagie.text.PageSize;
import com.lowagie.text.Paragraph;
import com.lowagie.text.Phrase;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import ma.facturation.model.Client;
import ma.facturation.model.Invoice;
import ma.facturation.model.InvoiceLine;
import ma.facturation.model.Settings;
import org.springframework.stereotype.Service;

import java.awt.Color;
import java.io.ByteArrayOutputStream;
import java.time.Instant;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Locale;

@Service
public class InvoicePdfService {

    private static final DateTimeFormatter DATE_FMT =
            DateTimeFormatter.ofPattern("dd/MM/yyyy", Locale.FRENCH);

    private static final Font FONT_TITLE = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 18);
    private static final Font FONT_BOLD = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 10);
    private static final Font FONT_NORMAL = FontFactory.getFont(FontFactory.HELVETICA, 10);
    private static final Font FONT_SMALL = FontFactory.getFont(FontFactory.HELVETICA, 9);

    public byte[] generatePdf(Invoice invoice, Client client, Settings settings) {
        try (ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            Document document = new Document(PageSize.A4, 40, 40, 50, 50);
            PdfWriter.getInstance(document, out);
            document.open();

            String companyName = settings != null && settings.getNomSociete() != null
                    ? settings.getNomSociete()
                    : "Ma Société";

            Paragraph title = new Paragraph("FACTURE", FONT_TITLE);
            title.setAlignment(Element.ALIGN_RIGHT);
            document.add(title);

            document.add(new Paragraph(companyName, FONT_BOLD));
            if (settings != null) {
                addIfPresent(document, settings.getAdresse());
                addIfPresent(document, settings.getCpVille());
                addIfPresent(document, settings.getTel());
                addIfPresent(document, settings.getEmail());
            }
            document.add(Chunk.NEWLINE);

            document.add(new Paragraph("N° " + safe(invoice.getNumero()), FONT_BOLD));
            document.add(new Paragraph("Date : " + formatDate(invoice.getDateCreation()), FONT_NORMAL));
            if (invoice.getStatut() != null) {
                document.add(new Paragraph("Statut : " + invoice.getStatut().name(), FONT_NORMAL));
            }
            document.add(Chunk.NEWLINE);

            document.add(new Paragraph("Client", FONT_BOLD));
            if (client != null) {
                document.add(new Paragraph(safe(client.getNom()), FONT_NORMAL));
                addIfPresent(document, client.getEmail());
                addIfPresent(document, client.getTel());
                addIfPresent(document, client.getAdresse());
            }
            document.add(Chunk.NEWLINE);

            PdfPTable table = new PdfPTable(new float[]{4f, 1f, 2f, 1.5f, 2f});
            table.setWidthPercentage(100);
            addHeaderCell(table, "Désignation");
            addHeaderCell(table, "Qté");
            addHeaderCell(table, "P.U.");
            addHeaderCell(table, "Remise");
            addHeaderCell(table, "Total");

            List<InvoiceLine> lines = invoice.getArticles() != null ? invoice.getArticles() : List.of();
            for (InvoiceLine line : lines) {
                table.addCell(cell(safe(line.getDesignation())));
                table.addCell(cell(formatNumber(line.getQte())));
                table.addCell(cell(formatMoney(line.getPrixUnitaire(), invoice)));
                table.addCell(cell(line.getRemise() != null && line.getRemise() > 0
                        ? formatNumber(line.getRemise()) + " %"
                        : "0 %"));
                table.addCell(cell(formatMoney(line.getTotalLigne(), invoice)));
            }
            document.add(table);
            document.add(Chunk.NEWLINE);

            PdfPTable totals = new PdfPTable(2);
            totals.setWidthPercentage(45);
            totals.setHorizontalAlignment(Element.ALIGN_RIGHT);
            addTotalRow(totals, "Total HT", formatMoney(invoice.getTotalHt(), invoice));
            addTotalRow(totals, "TVA", formatMoney(invoice.getTva(), invoice));
            addTotalRow(totals, "Total TTC", formatMoney(invoice.getTotalTtc(), invoice));
            document.add(totals);

            if (invoice.getSignedAt() != null) {
                document.add(Chunk.NEWLINE);
                document.add(new Paragraph(
                        "Signé électroniquement le " + formatDate(invoice.getSignedAt()),
                        FONT_SMALL));
            }

            if (settings != null && settings.getRib() != null && !settings.getRib().isBlank()) {
                document.add(Chunk.NEWLINE);
                document.add(new Paragraph("RIB : " + settings.getRib(), FONT_SMALL));
                if (settings.getBanque() != null && !settings.getBanque().isBlank()) {
                    document.add(new Paragraph("Banque : " + settings.getBanque(), FONT_SMALL));
                }
            }

            document.close();
            return out.toByteArray();
        } catch (Exception e) {
            throw new IllegalStateException("Erreur génération PDF facture", e);
        }
    }

    private static void addIfPresent(Document document, String text) throws Exception {
        if (text != null && !text.isBlank()) {
            document.add(new Paragraph(text.trim(), FONT_NORMAL));
        }
    }

    private static void addHeaderCell(PdfPTable table, String label) {
        PdfPCell cell = new PdfPCell(new Phrase(label, FONT_BOLD));
        cell.setBackgroundColor(new Color(240, 180, 41));
        cell.setPadding(6);
        table.addCell(cell);
    }

    private static PdfPCell cell(String text) {
        PdfPCell cell = new PdfPCell(new Phrase(text, FONT_NORMAL));
        cell.setPadding(5);
        return cell;
    }

    private static void addTotalRow(PdfPTable table, String label, String value) {
        PdfPCell labelCell = new PdfPCell(new Phrase(label, FONT_BOLD));
        labelCell.setBorder(PdfPCell.NO_BORDER);
        labelCell.setHorizontalAlignment(Element.ALIGN_RIGHT);
        labelCell.setPadding(4);
        PdfPCell valueCell = new PdfPCell(new Phrase(value, FONT_NORMAL));
        valueCell.setBorder(PdfPCell.NO_BORDER);
        valueCell.setHorizontalAlignment(Element.ALIGN_RIGHT);
        valueCell.setPadding(4);
        table.addCell(labelCell);
        table.addCell(valueCell);
    }

    private static String formatDate(Instant instant) {
        if (instant == null) return "—";
        return DATE_FMT.format(instant.atZone(ZoneId.systemDefault()));
    }

    private static String formatMoney(Double value, Invoice invoice) {
        if (value == null) return "0,00 " + invoice.effectiveDevise().name();
        return String.format(Locale.FRENCH, "%,.2f %s", value, invoice.effectiveDevise().name());
    }

    private static String formatNumber(Double value) {
        if (value == null) return "0";
        if (value == Math.floor(value)) {
            return String.format(Locale.FRENCH, "%.0f", value);
        }
        return String.format(Locale.FRENCH, "%.2f", value);
    }

    private static String safe(String value) {
        return value != null ? value : "—";
    }
}
