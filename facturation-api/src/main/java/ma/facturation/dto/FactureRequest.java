package ma.facturation.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

import java.util.List;

public class FactureRequest {

    @JsonProperty("client_id")
    @NotBlank(message = "Le client est requis")
    private String clientId;

    @JsonProperty("methode_calcul")
    @NotNull(message = "La méthode de calcul est requise")
    @Min(1)
    @Max(4)
    private Integer methodeCalcul;

    @JsonProperty("remise_globale")
    private Double remiseGlobale;

    @JsonProperty("date_creation")
    private Long dateCreation;

    @NotEmpty(message = "Au moins une ligne d'article est requise")
    @Valid
    private List<InvoiceLineRequest> articles;

    private String devise;

    @JsonProperty("taux_change")
    private Double tauxChange;

    public String getClientId() {
        return clientId;
    }

    public void setClientId(String clientId) {
        this.clientId = clientId;
    }

    public Integer getMethodeCalcul() {
        return methodeCalcul;
    }

    public void setMethodeCalcul(Integer methodeCalcul) {
        this.methodeCalcul = methodeCalcul;
    }

    public Double getRemiseGlobale() {
        return remiseGlobale;
    }

    public void setRemiseGlobale(Double remiseGlobale) {
        this.remiseGlobale = remiseGlobale;
    }

    public Long getDateCreation() {
        return dateCreation;
    }

    public void setDateCreation(Long dateCreation) {
        this.dateCreation = dateCreation;
    }

    public List<InvoiceLineRequest> getArticles() {
        return articles;
    }

    public void setArticles(List<InvoiceLineRequest> articles) {
        this.articles = articles;
    }

    public String getDevise() {
        return devise;
    }

    public void setDevise(String devise) {
        this.devise = devise;
    }

    public Double getTauxChange() {
        return tauxChange;
    }

    public void setTauxChange(Double tauxChange) {
        this.tauxChange = tauxChange;
    }
}
