package ma.facturation.service;

import ma.facturation.dto.ArticleRequest;
import ma.facturation.dto.ArticleResponse;
import ma.facturation.model.Article;
import ma.facturation.model.Category;
import ma.facturation.repository.ArticleRepository;
import ma.facturation.repository.CategoryRepository;
import ma.facturation.security.CompanyContext;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ArticleService {

    private final ArticleRepository articleRepository;
    private final CategoryRepository categoryRepository;

    public ArticleService(ArticleRepository articleRepository, CategoryRepository categoryRepository) {
        this.articleRepository = articleRepository;
        this.categoryRepository = categoryRepository;
    }

    public List<ArticleResponse> findAll(String categorieId) {
        String companyId = CompanyContext.getRequiredCompanyId();
        List<Article> articles = categorieId != null && !categorieId.isBlank()
                ? articleRepository.findByCompanyIdAndCategorieId(companyId, categorieId)
                : articleRepository.findByCompanyId(companyId);
        return articles.stream().map(this::toResponse).toList();
    }

    public ArticleResponse getById(String id) {
        return toResponse(getEntity(id));
    }

    public ArticleResponse create(ArticleRequest request) {
        String companyId = CompanyContext.getRequiredCompanyId();
        validateCategory(request.getCategorieId(), companyId);
        Article article = new Article(
                request.getDesignation().trim(),
                request.getPrixUnitaire(),
                request.getCategorieId());
        article.setCompanyId(companyId);
        return toResponse(articleRepository.save(article));
    }

    public ArticleResponse update(String id, ArticleRequest request) {
        Article article = getEntity(id);
        String companyId = CompanyContext.getRequiredCompanyId();
        validateCategory(request.getCategorieId(), companyId);
        article.setDesignation(request.getDesignation().trim());
        article.setPrixUnitaire(request.getPrixUnitaire());
        article.setCategorieId(request.getCategorieId());
        return toResponse(articleRepository.save(article));
    }

    public void delete(String id) {
        getEntity(id);
        articleRepository.deleteById(id);
    }

    private Article getEntity(String id) {
        String companyId = CompanyContext.getRequiredCompanyId();
        Article article = articleRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Article introuvable"));
        if (article.getCompanyId() != null && !companyId.equals(article.getCompanyId())) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Article introuvable");
        }
        return article;
    }

    private void validateCategory(String categorieId, String companyId) {
        Category category = categoryRepository.findById(categorieId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Catégorie invalide"));
        if (category.getCompanyId() != null && !companyId.equals(category.getCompanyId())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Catégorie invalide");
        }
    }

    private ArticleResponse toResponse(Article article) {
        String categorieNom = categoryRepository.findById(article.getCategorieId())
                .map(Category::getNom)
                .orElse(null);
        return ArticleResponse.from(article, categorieNom);
    }
}
