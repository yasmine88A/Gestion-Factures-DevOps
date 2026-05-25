package ma.facturation.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import ma.facturation.model.InvoiceLine;

public class InvoiceLineResponse {

    @JsonProperty("article_id")
    private String articleId;

    private String designation;
    private Double qte;

    @JsonProperty("prix_unitaire")
    private Double prixUnitaire;

    private Double remise;

    @JsonProperty("total_ligne")
    private Double totalLigne;

    @JsonProperty("categorie_id")
    private String categorieId;

    public static InvoiceLineResponse from(InvoiceLine line) {
        InvoiceLineResponse dto = new InvoiceLineResponse();
        dto.articleId = line.getArticleId();
        dto.designation = line.getDesignation();
        dto.qte = line.getQte();
        dto.prixUnitaire = line.getPrixUnitaire();
        dto.remise = line.getRemise();
        dto.totalLigne = line.getTotalLigne();
        dto.categorieId = line.getCategorieId();
        return dto;
    }

    public String getArticleId() {
        return articleId;
    }

    public String getDesignation() {
        return designation;
    }

    public Double getQte() {
        return qte;
    }

    public Double getPrixUnitaire() {
        return prixUnitaire;
    }

    public Double getRemise() {
        return remise;
    }

    public Double getTotalLigne() {
        return totalLigne;
    }

    public String getCategorieId() {
        return categorieId;
    }
}
