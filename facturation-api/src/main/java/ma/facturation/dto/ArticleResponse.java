package ma.facturation.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import ma.facturation.model.Article;

public class ArticleResponse {

    private String id;
    private String designation;

    @JsonProperty("prix_unitaire")
    private Double prixUnitaire;

    @JsonProperty("categorie_id")
    private String categorieId;

    @JsonProperty("categorie_nom")
    private String categorieNom;

    public static ArticleResponse from(Article article, String categorieNom) {
        ArticleResponse dto = new ArticleResponse();
        dto.id = article.getId();
        dto.designation = article.getDesignation();
        dto.prixUnitaire = article.getPrixUnitaire();
        dto.categorieId = article.getCategorieId();
        dto.categorieNom = categorieNom;
        return dto;
    }

    public String getId() {
        return id;
    }

    public String getDesignation() {
        return designation;
    }

    public Double getPrixUnitaire() {
        return prixUnitaire;
    }

    public String getCategorieId() {
        return categorieId;
    }

    public String getCategorieNom() {
        return categorieNom;
    }
}
