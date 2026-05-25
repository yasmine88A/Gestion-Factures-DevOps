package ma.facturation.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import ma.facturation.model.Role;
import ma.facturation.model.User;

import java.time.Instant;
import java.util.List;

public class UserResponse {

    private String id;
    private String email;
    private String nom;
    private Role role;
    private Instant createdAt;

    @JsonProperty("company_ids")
    private List<String> companyIds;

    @JsonProperty("active_company_id")
    private String activeCompanyId;

    public static UserResponse from(User user) {
        UserResponse dto = new UserResponse();
        dto.id = user.getId();
        dto.email = user.getEmail();
        dto.nom = user.getNom();
        dto.role = user.getRole();
        dto.createdAt = user.getCreatedAt();
        dto.companyIds = user.getCompanyIds();
        dto.activeCompanyId = user.getActiveCompanyId();
        return dto;
    }

    public String getId() {
        return id;
    }

    public String getEmail() {
        return email;
    }

    public String getNom() {
        return nom;
    }

    public Role getRole() {
        return role;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public List<String> getCompanyIds() {
        return companyIds;
    }

    public String getActiveCompanyId() {
        return activeCompanyId;
    }
}
