package ma.facturation.service;

import ma.facturation.model.Invoice;
import ma.facturation.model.InvoiceStatus;
import ma.facturation.model.Role;
import ma.facturation.model.User;
import ma.facturation.repository.InvoiceRepository;
import ma.facturation.security.AuthenticatedUser;
import ma.facturation.security.CompanyContext;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CompanyIsolationTest {

    @Mock
    private InvoiceRepository invoiceRepository;

    @AfterEach
    void cleanup() {
        SecurityContextHolder.clearContext();
        CompanyContext.clear();
    }

    @Test
    void getById_rejectsInvoiceFromOtherCompany() {
        User agent = new User();
        agent.setId("agent-1");
        agent.setRole(Role.USER);
        SecurityContextHolder.getContext().setAuthentication(
                new UsernamePasswordAuthenticationToken(new AuthenticatedUser(agent), null));

        CompanyContext.set("company-A");

        Invoice invoice = new Invoice();
        invoice.setId("inv-1");
        invoice.setCompanyId("company-B");
        invoice.setCreatedBy("agent-1");
        invoice.setStatut(InvoiceStatus.EN_ATTENTE);

        when(invoiceRepository.findById("inv-1")).thenReturn(Optional.of(invoice));

        InvoiceService service = new InvoiceService(
                invoiceRepository, null, null, null, null, null, null, null, null);

        ResponseStatusException ex = assertThrows(ResponseStatusException.class,
                () -> service.getById("inv-1"));
        assertEquals(HttpStatus.NOT_FOUND, ex.getStatusCode());
    }
}
