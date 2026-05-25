package ma.facturation.service;

import ma.facturation.dto.ArchiveResponse;
import ma.facturation.model.Invoice;
import ma.facturation.model.InvoiceStatus;
import ma.facturation.model.Role;
import ma.facturation.model.User;
import ma.facturation.repository.ClientRepository;
import ma.facturation.repository.InvoiceRepository;
import ma.facturation.security.AuthenticatedUser;
import ma.facturation.security.CompanyContext;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;

import java.time.Instant;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class InvoiceArchiveServiceTest {

    @Mock
    private InvoiceRepository invoiceRepository;

    @Mock
    private ClientRepository clientRepository;

    @AfterEach
    void clearSecurity() {
        SecurityContextHolder.clearContext();
        CompanyContext.clear();
    }

    @Test
    void getArchive_filtersByYearAndComputesTotals() {
        CompanyContext.set("company-1");
        User admin = new User();
        admin.setId("admin-1");
        admin.setRole(Role.ADMIN);
        SecurityContextHolder.getContext().setAuthentication(
                new UsernamePasswordAuthenticationToken(new AuthenticatedUser(admin), null));

        Invoice inv2025 = invoice("FAC-2025-0001", "2025-06-15T10:00:00Z", 1000.0, InvoiceStatus.PAYEE);
        Invoice inv2026 = invoice("FAC-2026-0001", "2026-01-10T10:00:00Z", 2000.0, InvoiceStatus.EN_ATTENTE);

        when(invoiceRepository.findByCompanyIdOrderByDateCreationDesc("company-1"))
                .thenReturn(List.of(inv2025, inv2026));

        InvoiceExportService exportService = new InvoiceExportService(invoiceRepository, clientRepository);
        InvoiceArchiveService archiveService = new InvoiceArchiveService(exportService);

        ArchiveResponse archive = archiveService.getArchive(2025);

        assertEquals(2025, archive.getYear());
        assertEquals(1, archive.getCount());
        assertEquals(1000.0, archive.getTotalTtc());
        assertEquals(1000.0, archive.getTotalTtcPayees());
        assertEquals(1, archive.getCountPayees());
        assertEquals(1, archive.getFactures().size());
        assertEquals("FAC-2025-0001", archive.getFactures().get(0).getNumero());
    }

    private static Invoice invoice(String numero, String instant, double ttc, InvoiceStatus statut) {
        Invoice invoice = new Invoice();
        invoice.setNumero(numero);
        invoice.setDateCreation(Instant.parse(instant));
        invoice.setTotalTtc(ttc);
        invoice.setStatut(statut);
        return invoice;
    }
}
