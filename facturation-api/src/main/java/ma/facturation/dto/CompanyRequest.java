package ma.facturation.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import ma.facturation.model.Company;
import ma.facturation.model.Devise;

public class CompanyRequest {

    @JsonProperty("raison_sociale")
    private String raisonSociale;

    private String ice;
    private String adresse;

    @JsonProperty("logo_url")
    private String logoUrl;

    @JsonProperty("devise_defaut")
    private String deviseDefaut;

    public String getRaisonSociale() {
        return raisonSociale;
    }

    public void setRaisonSociale(String raisonSociale) {
        this.raisonSociale = raisonSociale;
    }

    public String getIce() {
        return ice;
    }

    public void setIce(String ice) {
        this.ice = ice;
    }

    public String getAdresse() {
        return adresse;
    }

    public void setAdresse(String adresse) {
        this.adresse = adresse;
    }

    public String getLogoUrl() {
        return logoUrl;
    }

    public void setLogoUrl(String logoUrl) {
        this.logoUrl = logoUrl;
    }

    public String getDeviseDefaut() {
        return deviseDefaut;
    }

    public void setDeviseDefaut(String deviseDefaut) {
        this.deviseDefaut = deviseDefaut;
    }
}
