package ma.facturation.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import ma.facturation.model.Client;

import java.time.Instant;

public class ClientResponse {

    private String id;
    private String nom;
    private String email;
    private String tel;
    private String adresse;

    @JsonProperty("created_by")
    private String createdBy;

    @JsonProperty("created_at")
    private Instant createdAt;

    public static ClientResponse from(Client client) {
        ClientResponse dto = new ClientResponse();
        dto.id = client.getId();
        dto.nom = client.getNom();
        dto.email = client.getEmail();
        dto.tel = client.getTel();
        dto.adresse = client.getAdresse();
        dto.createdBy = client.getCreatedBy();
        dto.createdAt = client.getCreatedAt();
        return dto;
    }

    public String getId() {
        return id;
    }

    public String getNom() {
        return nom;
    }

    public String getEmail() {
        return email;
    }

    public String getTel() {
        return tel;
    }

    public String getAdresse() {
        return adresse;
    }

    public String getCreatedBy() {
        return createdBy;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }
}
