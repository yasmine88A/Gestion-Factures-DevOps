package ma.facturation.repository;

import ma.facturation.model.Client;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.util.Optional;

public interface ClientRepository extends MongoRepository<Client, String> {

    List<Client> findByCompanyId(String companyId);

    List<Client> findByCompanyIdAndCreatedBy(String companyId, String createdBy);

    boolean existsByCompanyIdAndEmailIgnoreCase(String companyId, String email);

    boolean existsByCompanyIdAndEmailIgnoreCaseAndIdNot(String companyId, String email, String id);

    // Legacy
    List<Client> findByCreatedBy(String createdBy);

    Optional<Client> findByEmailIgnoreCase(String email);

    boolean existsByEmailIgnoreCase(String email);

    boolean existsByEmailIgnoreCaseAndIdNot(String email, String id);
}
