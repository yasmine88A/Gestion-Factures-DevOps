package ma.facturation.repository;

import ma.facturation.model.Article;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface ArticleRepository extends MongoRepository<Article, String> {

    List<Article> findByCompanyId(String companyId);

    List<Article> findByCompanyIdAndCategorieId(String companyId, String categorieId);

    boolean existsByCompanyIdAndCategorieId(String companyId, String categorieId);

    // Legacy
    List<Article> findByCategorieId(String categorieId);

    boolean existsByCategorieId(String categorieId);
}
