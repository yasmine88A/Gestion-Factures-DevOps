package ma.facturation.service;

import ma.facturation.model.Client;
import ma.facturation.model.Invoice;
import ma.facturation.model.InvoiceStatus;
import ma.facturation.model.Role;
import ma.facturation.repository.ClientRepository;
import ma.facturation.repository.InvoiceRepository;
import ma.facturation.security.AuthenticatedUser;
import ma.facturation.security.CompanyContext;
import ma.facturation.security.SecurityUtils;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.time.Instant;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class InvoiceExportService {

    private static final DateTimeFormatter DATE_FMT =
            DateTimeFormatter.ofPattern("dd/MM/yyyy", Locale.FRENCH);

    private final InvoiceRepository invoiceRepository;
    private final ClientRepository clientRepository;

    public InvoiceExportService(InvoiceRepository invoiceRepository, ClientRepository clientRepository) {
        this.invoiceRepository = invoiceRepository;
        this.clientRepository = clientRepository;
    }

    public byte[] exportExcel(Long fromMs, Long toMs, InvoiceStatus statut) {
        List<Invoice> invoices = loadInvoicesForCurrentUser();
        List<Invoice> filtered = invoices.stream()
                .filter(i -> isWithinBounds(i, fromMs, toMs))
                .filter(i -> statut == null || i.getStatut() == statut)
                .toList();

        Map<String, Client> clients = clientRepository.findByCompanyId(CompanyContext.getRequiredCompanyId()).stream()
                .collect(Collectors.toMap(Client::getId, c -> c, (a, b) -> a));

        try (Workbook workbook = new XSSFWorkbook(); ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            Sheet sheet = workbook.createSheet("Factures");
            Row header = sheet.createRow(0);
            String[] columns = {
                    "Numéro", "Date création", "Client", "Total HT", "TVA", "Total TTC",
                    "Devise", "Statut", "Date dépôt", "Date encaissement"
            };
            for (int i = 0; i < columns.length; i++) {
                header.createCell(i).setCellValue(columns[i]);
            }

            int rowIdx = 1;
            for (Invoice inv : filtered) {
                Row row = sheet.createRow(rowIdx++);
                Client client = clients.get(inv.getClientId());
                row.createCell(0).setCellValue(inv.getNumero() != null ? inv.getNumero() : "");
                row.createCell(1).setCellValue(formatDate(inv.getDateCreation()));
                row.createCell(2).setCellValue(client != null ? client.getNom() : "");
                row.createCell(3).setCellValue(safe(inv.getTotalHt()));
                row.createCell(4).setCellValue(safe(inv.getTva()));
                row.createCell(5).setCellValue(safe(inv.getTotalTtc()));
                row.createCell(6).setCellValue(inv.effectiveDevise().name());
                row.createCell(7).setCellValue(inv.getStatut() != null ? inv.getStatut().name() : "");
                row.createCell(8).setCellValue(formatDate(inv.getDateDepot()));
                row.createCell(9).setCellValue(formatDate(inv.getDateEncaissement()));
            }

            for (int i = 0; i < columns.length; i++) {
                sheet.autoSizeColumn(i);
            }

            workbook.write(out);
            return out.toByteArray();
        } catch (Exception e) {
            throw new IllegalStateException("Erreur génération Excel", e);
        }
    }

    public List<Invoice> loadInvoicesForCurrentUser() {
        String companyId = CompanyContext.getRequiredCompanyId();
        AuthenticatedUser auth = SecurityUtils.getCurrentUser();
        if (auth.getRole() == Role.ADMIN) {
            return invoiceRepository.findByCompanyIdOrderByDateCreationDesc(companyId);
        }
        return invoiceRepository.findByCompanyIdAndCreatedByOrderByDateCreationDesc(companyId, auth.getUid());
    }

    public boolean isWithinBounds(Invoice invoice, Long fromMs, Long toMs) {
        if (invoice.getDateCreation() == null) {
            return fromMs == null && toMs == null;
        }
        long t = invoice.getDateCreation().toEpochMilli();
        if (fromMs != null && t < fromMs) return false;
        if (toMs != null && t > toMs) return false;
        return true;
    }

    private static String formatDate(Instant instant) {
        if (instant == null) return "";
        return DATE_FMT.format(instant.atZone(ZoneId.systemDefault()));
    }

    private static double safe(Double v) {
        return v == null ? 0.0 : v;
    }
}
