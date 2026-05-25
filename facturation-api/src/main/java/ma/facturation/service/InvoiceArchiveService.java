package ma.facturation.service;

import ma.facturation.dto.ArchiveResponse;
import ma.facturation.dto.FactureResponse;
import ma.facturation.model.Invoice;
import ma.facturation.model.InvoiceStatus;
import ma.facturation.util.YearBounds;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.ZoneId;
import java.util.List;

@Service
public class InvoiceArchiveService {

    private static final int MIN_YEAR = 2000;
    private static final int MAX_YEAR = 2100;

    private final InvoiceExportService invoiceExportService;

    public InvoiceArchiveService(InvoiceExportService invoiceExportService) {
        this.invoiceExportService = invoiceExportService;
    }

    public ArchiveResponse getArchive(int year) {
        validateYear(year);
        YearBounds.Bounds bounds = YearBounds.of(year, ZoneId.systemDefault());
        List<Invoice> invoices = invoiceExportService.loadInvoicesForCurrentUser().stream()
                .filter(i -> invoiceExportService.isWithinBounds(i, bounds.fromMs(), bounds.toMs()))
                .toList();

        double totalTtc = invoices.stream()
                .mapToDouble(i -> i.getTotalTtc() != null ? i.getTotalTtc() : 0.0)
                .sum();
        List<Invoice> payees = invoices.stream()
                .filter(i -> i.getStatut() == InvoiceStatus.PAYEE)
                .toList();
        double totalTtcPayees = payees.stream()
                .mapToDouble(i -> i.getTotalTtc() != null ? i.getTotalTtc() : 0.0)
                .sum();

        ArchiveResponse response = new ArchiveResponse();
        response.setYear(year);
        response.setCount(invoices.size());
        response.setTotalTtc(totalTtc);
        response.setTotalTtcPayees(totalTtcPayees);
        response.setCountPayees(payees.size());
        response.setFactures(invoices.stream().map(FactureResponse::from).toList());
        return response;
    }

    public byte[] exportArchive(int year) {
        validateYear(year);
        YearBounds.Bounds bounds = YearBounds.of(year, ZoneId.systemDefault());
        return invoiceExportService.exportExcel(bounds.fromMs(), bounds.toMs(), null);
    }

    private static void validateYear(int year) {
        if (year < MIN_YEAR || year > MAX_YEAR) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Année invalide");
        }
    }
}
