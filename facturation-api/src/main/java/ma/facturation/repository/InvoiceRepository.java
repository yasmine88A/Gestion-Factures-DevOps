package ma.facturation.repository;

import ma.facturation.model.Invoice;
import ma.facturation.model.InvoiceStatus;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.util.Optional;

public interface InvoiceRepository extends MongoRepository<Invoice, String> {

    List<Invoice> findByCompanyIdAndCreatedByOrderByDateCreationDesc(String companyId, String createdBy);

    List<Invoice> findByCompanyIdOrderByDateCreationDesc(String companyId);

    List<Invoice> findByCompanyIdAndNumeroStartingWith(String companyId, String prefix);

    Optional<Invoice> findByCompanyIdAndNumero(String companyId, String numero);

    boolean existsByCompanyIdAndNumero(String companyId, String numero);

    List<Invoice> findByCompanyIdAndStatut(String companyId, InvoiceStatus statut);

    // Legacy — migration only
    List<Invoice> findByCreatedByOrderByDateCreationDesc(String createdBy);

    List<Invoice> findAllByOrderByDateCreationDesc();

    List<Invoice> findByNumeroStartingWith(String prefix);

    Optional<Invoice> findByNumero(String numero);

    boolean existsByNumero(String numero);

    List<Invoice> findByStatut(InvoiceStatus statut);
}
