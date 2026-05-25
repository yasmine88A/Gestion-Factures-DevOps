package ma.facturation.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import ma.facturation.model.Notification;
import ma.facturation.model.NotificationType;

public class NotificationResponse {

    private String id;

    @JsonProperty("user_id")
    private String userId;

    private NotificationType type;

    @JsonProperty("facture_id")
    private String factureId;

    private String message;
    private boolean lu;

    @JsonProperty("created_at")
    private Long createdAt;

    public static NotificationResponse from(Notification n) {
        NotificationResponse dto = new NotificationResponse();
        dto.id = n.getId();
        dto.userId = n.getUserId();
        dto.type = n.getType();
        dto.factureId = n.getFactureId();
        dto.message = n.getMessage();
        dto.lu = n.isLu();
        dto.createdAt = n.getCreatedAt() == null ? null : n.getCreatedAt().toEpochMilli();
        return dto;
    }

    public String getId() {
        return id;
    }

    public String getUserId() {
        return userId;
    }

    public NotificationType getType() {
        return type;
    }

    public String getFactureId() {
        return factureId;
    }

    public String getMessage() {
        return message;
    }

    public boolean isLu() {
        return lu;
    }

    public Long getCreatedAt() {
        return createdAt;
    }
}
