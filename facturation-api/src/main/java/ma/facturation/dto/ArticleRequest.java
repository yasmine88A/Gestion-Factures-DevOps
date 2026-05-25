package ma.facturation.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public class ArticleRequest {

    @NotBlank(message = "La désignation est requise")
    private String designation;

    @NotNull(message = "Le prix unitaire est requis")
    @Positive(message = "Le prix doit être positif")
    @JsonProperty("prix_unitaire")
    private Double prixUnitaire;

    @NotBlank(message = "La catégorie est requise")
    @JsonProperty("categorie_id")
    private String categorieId;

    public String getDesignation() {
        return designation;
    }

    public void setDesignation(String designation) {
        this.designation = designation;
    }

    public Double getPrixUnitaire() {
        return prixUnitaire;
    }

    public void setPrixUnitaire(Double prixUnitaire) {
        this.prixUnitaire = prixUnitaire;
    }

    public String getCategorieId() {
        return categorieId;
    }

    public void setCategorieId(String categorieId) {
        this.categorieId = categorieId;
    }
}
