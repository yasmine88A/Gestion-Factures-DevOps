package ma.facturation.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Document(collection = "companies")
public class Company {

    @Id
    private String id;

    private String raisonSociale;
    private String ice;
    private String adresse;
    private String logoUrl;
    private Devise deviseDefaut;
    private Instant createdAt;

    public Company() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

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

    public Devise getDeviseDefaut() {
        return deviseDefaut;
    }

    public void setDeviseDefaut(Devise deviseDefaut) {
        this.deviseDefaut = deviseDefaut;
    }

    public Devise effectiveDeviseDefaut() {
        return Devise.orDefault(deviseDefaut);
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }
}
