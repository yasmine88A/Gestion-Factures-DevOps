package ma.facturation.dto;

import ma.facturation.model.User;

public class UserSummaryResponse {

    private String id;
    private String nom;
    private String email;

    public static UserSummaryResponse from(User user) {
        UserSummaryResponse dto = new UserSummaryResponse();
        dto.id = user.getId();
        dto.nom = user.getNom();
        dto.email = user.getEmail();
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
}
