package ma.facturation.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class SettingsRequest {

    @JsonProperty("nomSociete")
    private String nomSociete;
    private String adresse;

    @JsonProperty("cpVille")
    private String cpVille;

    private String tel;
    private String email;
    private String site;
    private String rc;
    private String ice;
    private String rib;
    private String banque;

    @JsonProperty("logoUrl")
    private String logoUrl;

    @JsonProperty("delaiPaiementJours")
    private Integer delaiPaiementJours;

    @JsonProperty("deviseDefaut")
    private String deviseDefaut;

    public String getNomSociete() {
        return nomSociete;
    }

    public void setNomSociete(String nomSociete) {
        this.nomSociete = nomSociete;
    }

    public String getAdresse() {
        return adresse;
    }

    public void setAdresse(String adresse) {
        this.adresse = adresse;
    }

    public String getCpVille() {
        return cpVille;
    }

    public void setCpVille(String cpVille) {
        this.cpVille = cpVille;
    }

    public String getTel() {
        return tel;
    }

    public void setTel(String tel) {
        this.tel = tel;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getSite() {
        return site;
    }

    public void setSite(String site) {
        this.site = site;
    }

    public String getRc() {
        return rc;
    }

    public void setRc(String rc) {
        this.rc = rc;
    }

    public String getIce() {
        return ice;
    }

    public void setIce(String ice) {
        this.ice = ice;
    }

    public String getRib() {
        return rib;
    }

    public void setRib(String rib) {
        this.rib = rib;
    }

    public String getBanque() {
        return banque;
    }

    public void setBanque(String banque) {
        this.banque = banque;
    }

    public String getLogoUrl() {
        return logoUrl;
    }

    public void setLogoUrl(String logoUrl) {
        this.logoUrl = logoUrl;
    }

    public Integer getDelaiPaiementJours() {
        return delaiPaiementJours;
    }

    public void setDelaiPaiementJours(Integer delaiPaiementJours) {
        this.delaiPaiementJours = delaiPaiementJours;
    }

    public String getDeviseDefaut() {
        return deviseDefaut;
    }

    public void setDeviseDefaut(String deviseDefaut) {
        this.deviseDefaut = deviseDefaut;
    }
}
