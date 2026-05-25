package ma.facturation.service;

import ma.facturation.dto.ClientRequest;
import ma.facturation.dto.ClientResponse;
import ma.facturation.model.Client;
import ma.facturation.model.Role;
import ma.facturation.security.AuthenticatedUser;
import ma.facturation.security.CompanyContext;
import ma.facturation.security.SecurityUtils;
import ma.facturation.repository.ClientRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.util.List;

@Service
public class ClientService {

    private final ClientRepository clientRepository;

    public ClientService(ClientRepository clientRepository) {
        this.clientRepository = clientRepository;
    }

    public List<ClientResponse> listForCurrentUser() {
        String companyId = CompanyContext.getRequiredCompanyId();
        AuthenticatedUser auth = SecurityUtils.getCurrentUser();
        List<Client> clients = auth.getRole() == Role.ADMIN
                ? clientRepository.findByCompanyId(companyId)
                : clientRepository.findByCompanyIdAndCreatedBy(companyId, auth.getUid());
        return clients.stream().map(ClientResponse::from).toList();
    }

    public ClientResponse getById(String id) {
        Client client = getEntityWithAccess(id);
        return ClientResponse.from(client);
    }

    public ClientResponse create(ClientRequest request) {
        String uid = SecurityUtils.getCurrentUid();
        String companyId = CompanyContext.getRequiredCompanyId();
        String email = request.getEmail().trim().toLowerCase();
        if (clientRepository.existsByCompanyIdAndEmailIgnoreCase(companyId, email)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Cet email est déjà utilisé par un autre client");
        }
        Client client = new Client();
        client.setNom(request.getNom().trim());
        client.setEmail(email);
        client.setTel(request.getTel().trim());
        client.setAdresse(request.getAdresse().trim());
        client.setCreatedBy(uid);
        client.setCompanyId(companyId);
        client.setCreatedAt(Instant.now());
        return ClientResponse.from(clientRepository.save(client));
    }

    public ClientResponse update(String id, ClientRequest request) {
        Client client = getEntityWithAccess(id);
        String companyId = CompanyContext.getRequiredCompanyId();
        String email = request.getEmail().trim().toLowerCase();
        if (clientRepository.existsByCompanyIdAndEmailIgnoreCaseAndIdNot(companyId, email, id)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Cet email est déjà utilisé par un autre client");
        }
        client.setNom(request.getNom().trim());
        client.setEmail(email);
        client.setTel(request.getTel().trim());
        client.setAdresse(request.getAdresse().trim());
        return ClientResponse.from(clientRepository.save(client));
    }

    public void delete(String id) {
        Client client = getEntityWithAccess(id);
        clientRepository.delete(client);
    }

    private Client getEntityWithAccess(String id) {
        String companyId = CompanyContext.getRequiredCompanyId();
        Client client = clientRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Client introuvable"));
        if (client.getCompanyId() != null && !companyId.equals(client.getCompanyId())) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Client introuvable");
        }
        AuthenticatedUser auth = SecurityUtils.getCurrentUser();
        if (auth.getRole() != Role.ADMIN && !client.getCreatedBy().equals(auth.getUid())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Accès refusé à ce client");
        }
        return client;
    }
}
