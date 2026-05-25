package ma.facturation.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import ma.facturation.model.Client;
import ma.facturation.model.Invoice;
import ma.facturation.repository.ClientRepository;
import org.springframework.stereotype.Service;

import java.util.LinkedHashMap;
import java.util.Map;

@Service
public class InvoiceQrPayloadService {

    private final ObjectMapper objectMapper;
    private final ClientRepository clientRepository;

    public InvoiceQrPayloadService(ObjectMapper objectMapper, ClientRepository clientRepository) {
        this.objectMapper = objectMapper;
        this.clientRepository = clientRepository;
    }

    public String build(Invoice invoice) {
        Client client = clientRepository.findById(invoice.getClientId()).orElse(null);
        Map<String, Object> data = new LinkedHashMap<>();
        data.put("type", "FACTURE");
        data.put("id", invoice.getId());
        data.put("numero", invoice.getNumero());
        data.put("statut", invoice.getStatut() != null ? invoice.getStatut().name() : null);
        if (invoice.getDateCreation() != null) {
            data.put("date_creation", invoice.getDateCreation().toEpochMilli());
        }
        data.put("total_ht", invoice.getTotalHt());
        data.put("tva", invoice.getTva());
        data.put("total_ttc", invoice.getTotalTtc());
        data.put("methode_calcul", invoice.getMethodeCalcul());
        data.put("devise", invoice.effectiveDevise().name());
        if (invoice.getTauxChange() != null) {
            data.put("taux_change", invoice.getTauxChange());
        }
        if (client != null) {
            data.put("client_nom", client.getNom());
            data.put("client_email", client.getEmail());
        }
        try {
            return objectMapper.writeValueAsString(data);
        } catch (JsonProcessingException e) {
            throw new IllegalStateException("Impossible de générer le JSON QR", e);
        }
    }
}
