package ma.facturation.service;

import ma.facturation.model.Invoice;
import org.junit.jupiter.api.Test;

import java.time.Instant;
import java.time.ZoneId;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class InvoiceExportServiceYearFilterTest {

    private final InvoiceExportService service = new InvoiceExportService(null, null);

    @Test
    void isWithinBounds_separates2025And2026() {
        ZoneId zone = ZoneId.systemDefault();
        var bounds2025 = ma.facturation.util.YearBounds.of(2025, zone);

        Invoice inv2025 = new Invoice();
        inv2025.setDateCreation(Instant.parse("2025-06-15T10:00:00Z"));

        Invoice inv2026 = new Invoice();
        inv2026.setDateCreation(Instant.parse("2026-01-10T10:00:00Z"));

        assertTrue(service.isWithinBounds(inv2025, bounds2025.fromMs(), bounds2025.toMs()));
        assertFalse(service.isWithinBounds(inv2026, bounds2025.fromMs(), bounds2025.toMs()));
    }
}
