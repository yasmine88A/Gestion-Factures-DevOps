package ma.facturation.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import ma.facturation.model.Company;
import ma.facturation.model.Devise;

public class CompanyResponse {

    private String id;

    @JsonProperty("raison_sociale")
    private String raisonSociale;

    private String ice;
    private String adresse;

    @JsonProperty("logo_url")
    private String logoUrl;

    @JsonProperty("devise_defaut")
    private Devise deviseDefaut;

    @JsonProperty("created_at")
    private Long createdAt;

    public static CompanyResponse from(Company company) {
        CompanyResponse dto = new CompanyResponse();
        dto.id = company.getId();
        dto.raisonSociale = company.getRaisonSociale();
        dto.ice = company.getIce();
        dto.adresse = company.getAdresse();
        dto.logoUrl = company.getLogoUrl();
        dto.deviseDefaut = company.effectiveDeviseDefaut();
        dto.createdAt = company.getCreatedAt() != null ? company.getCreatedAt().toEpochMilli() : null;
        return dto;
    }

    public String getId() {
        return id;
    }

    public String getRaisonSociale() {
        return raisonSociale;
    }

    public String getIce() {
        return ice;
    }

    public String getAdresse() {
        return adresse;
    }

    public String getLogoUrl() {
        return logoUrl;
    }

    public Devise getDeviseDefaut() {
        return deviseDefaut;
    }

    public Long getCreatedAt() {
        return createdAt;
    }
}
