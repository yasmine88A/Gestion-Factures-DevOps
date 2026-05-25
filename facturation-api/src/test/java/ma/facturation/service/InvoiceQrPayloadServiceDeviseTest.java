package ma.facturation.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import ma.facturation.model.Client;
import ma.facturation.model.Devise;
import ma.facturation.model.Invoice;
import ma.facturation.model.InvoiceStatus;
import ma.facturation.repository.ClientRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.Instant;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class InvoiceQrPayloadServiceDeviseTest {

    @Mock
    private ClientRepository clientRepository;

    private InvoiceQrPayloadService service;

    @BeforeEach
    void setUp() {
        service = new InvoiceQrPayloadService(new ObjectMapper(), clientRepository);
    }

    @Test
    void build_includesDeviseEur() throws Exception {
        Invoice invoice = new Invoice();
        invoice.setId("inv1");
        invoice.setNumero("FAC-2026-0001");
        invoice.setStatut(InvoiceStatus.EN_ATTENTE);
        invoice.setDateCreation(Instant.parse("2026-01-15T10:00:00Z"));
        invoice.setTotalHt(1000.0);
        invoice.setTva(200.0);
        invoice.setTotalTtc(1200.0);
        invoice.setMethodeCalcul(1);
        invoice.setDevise(Devise.EUR);
        invoice.setTauxChange(10.85);
        invoice.setClientId("client1");

        Client client = new Client();
        client.setNom("Client Test");
        client.setEmail("test@example.com");
        when(clientRepository.findById("client1")).thenReturn(Optional.of(client));

        String json = service.build(invoice);
        JsonNode node = new ObjectMapper().readTree(json);

        assertEquals("EUR", node.get("devise").asText());
        assertEquals(10.85, node.get("taux_change").asDouble(), 0.001);
        assertEquals("FAC-2026-0001", node.get("numero").asText());
    }

    @Test
    void build_defaultsToMadWhenDeviseNull() throws Exception {
        Invoice invoice = new Invoice();
        invoice.setId("inv2");
        invoice.setNumero("FAC-2026-0002");
        invoice.setTotalTtc(500.0);

        String json = service.build(invoice);
        JsonNode node = new ObjectMapper().readTree(json);

        assertEquals("MAD", node.get("devise").asText());
        assertTrue(node.get("taux_change") == null || node.get("taux_change").isNull());
    }
}
