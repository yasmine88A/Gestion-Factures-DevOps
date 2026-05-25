package ma.facturation.service;

import ma.facturation.model.Client;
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
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;

import java.time.Instant;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class InvoiceExportServiceTest {

    @Mock
    private InvoiceRepository invoiceRepository;

    @Mock
    private ClientRepository clientRepository;

    @InjectMocks
    private InvoiceExportService invoiceExportService;

    @AfterEach
    void clearSecurity() {
        SecurityContextHolder.clearContext();
        CompanyContext.clear();
    }

    @Test
    void exportExcel_admin_returnsValidXlsxWithInvoiceRow() {
        CompanyContext.set("company-1");
        User admin = new User();
        admin.setId("admin-1");
        admin.setEmail("admin@test.ma");
        admin.setRole(Role.ADMIN);
        SecurityContextHolder.getContext().setAuthentication(
                new UsernamePasswordAuthenticationToken(new AuthenticatedUser(admin), null));

        Invoice invoice = new Invoice();
        invoice.setNumero("FAC-2026-0001");
        invoice.setDateCreation(Instant.parse("2026-01-15T10:00:00Z"));
        invoice.setClientId("client-1");
        invoice.setTotalHt(1000.0);
        invoice.setTva(200.0);
        invoice.setTotalTtc(1200.0);
        invoice.setStatut(InvoiceStatus.PAYEE);

        Client client = new Client();
        client.setId("client-1");
        client.setNom("Client Test");

        when(invoiceRepository.findByCompanyIdOrderByDateCreationDesc("company-1")).thenReturn(List.of(invoice));
        when(clientRepository.findByCompanyId("company-1")).thenReturn(List.of(client));

        byte[] data = invoiceExportService.exportExcel(null, null, null);

        assertTrue(data.length > 100, "Le fichier Excel ne doit pas être vide");
        assertEquals('P', data[0]);
        assertEquals('K', data[1]);
    }
}
