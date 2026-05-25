package ma.facturation.repository;

import ma.facturation.model.Category;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.util.Optional;

public interface CategoryRepository extends MongoRepository<Category, String> {

    List<Category> findByCompanyId(String companyId);

    Optional<Category> findByCompanyIdAndNomIgnoreCase(String companyId, String nom);

    boolean existsByCompanyIdAndNomIgnoreCase(String companyId, String nom);

    // Legacy
    Optional<Category> findByNomIgnoreCase(String nom);

    boolean existsByNomIgnoreCase(String nom);
}
