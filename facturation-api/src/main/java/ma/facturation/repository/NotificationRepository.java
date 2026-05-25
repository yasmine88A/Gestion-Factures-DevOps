package ma.facturation.repository;

import ma.facturation.model.Notification;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface NotificationRepository extends MongoRepository<Notification, String> {

    List<Notification> findByUserIdOrderByCreatedAtDesc(String userId);

    long countByUserIdAndLuFalse(String userId);

    void deleteByFactureId(String factureId);
}
