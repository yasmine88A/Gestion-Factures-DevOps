package ma.facturation.service;

import ma.facturation.dto.CategoryRequest;
import ma.facturation.model.Category;
import ma.facturation.repository.ArticleRepository;
import ma.facturation.repository.CategoryRepository;
import ma.facturation.security.CompanyContext;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;
    private final ArticleRepository articleRepository;

    public CategoryService(CategoryRepository categoryRepository, ArticleRepository articleRepository) {
        this.categoryRepository = categoryRepository;
        this.articleRepository = articleRepository;
    }

    public List<Category> findAll() {
        return categoryRepository.findByCompanyId(CompanyContext.getRequiredCompanyId());
    }

    public Category getById(String id) {
        return getEntity(id);
    }

    public Category create(CategoryRequest request) {
        String companyId = CompanyContext.getRequiredCompanyId();
        String nom = request.getNom().trim();
        if (categoryRepository.existsByCompanyIdAndNomIgnoreCase(companyId, nom)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Ce nom de catégorie existe déjà");
        }
        Double taux = request.getTauxTva() != null ? request.getTauxTva() : defaultTvaForNom(nom);
        Category category = new Category(nom, taux);
        category.setCompanyId(companyId);
        return categoryRepository.save(category);
    }

    public Category update(String id, CategoryRequest request) {
        Category category = getEntity(id);
        String companyId = CompanyContext.getRequiredCompanyId();
        String nom = request.getNom().trim();
        if (categoryRepository.existsByCompanyIdAndNomIgnoreCase(companyId, nom)
                && !category.getNom().equalsIgnoreCase(nom)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Ce nom de catégorie existe déjà");
        }
        category.setNom(nom);
        if (request.getTauxTva() != null) {
            category.setTauxTva(request.getTauxTva());
        }
        return categoryRepository.save(category);
    }

    public void delete(String id) {
        String companyId = CompanyContext.getRequiredCompanyId();
        getEntity(id);
        if (articleRepository.existsByCompanyIdAndCategorieId(companyId, id)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Impossible de supprimer : des articles utilisent cette catégorie");
        }
        categoryRepository.deleteById(id);
    }

    private Category getEntity(String id) {
        String companyId = CompanyContext.getRequiredCompanyId();
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Catégorie introuvable"));
        if (category.getCompanyId() != null && !companyId.equals(category.getCompanyId())) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Catégorie introuvable");
        }
        return category;
    }

    private static Double defaultTvaForNom(String nom) {
        if (nom == null) return 0.2;
        return switch (nom.trim().toLowerCase()) {
            case "services" -> 0.1;
            case "formation" -> 0.0;
            default -> 0.2;
        };
    }
}
