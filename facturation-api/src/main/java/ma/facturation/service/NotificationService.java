package ma.facturation.service;

import ma.facturation.dto.NotificationResponse;
import ma.facturation.model.Invoice;
import ma.facturation.model.Notification;
import ma.facturation.model.NotificationType;
import ma.facturation.model.Role;
import ma.facturation.model.User;
import ma.facturation.repository.NotificationRepository;
import ma.facturation.repository.UserRepository;
import ma.facturation.security.SecurityUtils;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.util.List;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    public NotificationService(
            NotificationRepository notificationRepository,
            UserRepository userRepository) {
        this.notificationRepository = notificationRepository;
        this.userRepository = userRepository;
    }

    public List<NotificationResponse> listForCurrentUser() {
        String uid = SecurityUtils.getCurrentUid();
        return notificationRepository.findByUserIdOrderByCreatedAtDesc(uid).stream()
                .map(NotificationResponse::from)
                .toList();
    }

    public long unreadCount() {
        return notificationRepository.countByUserIdAndLuFalse(SecurityUtils.getCurrentUid());
    }

    public void markRead(String id) {
        Notification n = notificationRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Notification introuvable"));
        if (!n.getUserId().equals(SecurityUtils.getCurrentUid())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Accès refusé");
        }
        n.setLu(true);
        notificationRepository.save(n);
    }

    public void markAllRead() {
        String uid = SecurityUtils.getCurrentUid();
        List<Notification> list = notificationRepository.findByUserIdOrderByCreatedAtDesc(uid);
        for (Notification n : list) {
            if (!n.isLu()) {
                n.setLu(true);
                notificationRepository.save(n);
            }
        }
    }

    public void notifyAdminsFactureCreated(Invoice invoice) {
        for (User admin : userRepository.findByRole(Role.ADMIN)) {
            create(admin.getId(), NotificationType.FACTURE_CREEE, invoice,
                    "Nouvelle facture " + invoice.getNumero() + " en attente de validation.");
        }
    }

    public void notifyCreatorValidated(Invoice invoice) {
        create(invoice.getCreatedBy(), NotificationType.FACTURE_VALIDEE, invoice,
                "Votre facture " + invoice.getNumero() + " a été validée.");
    }

    public void notifyCreatorRejected(Invoice invoice) {
        create(invoice.getCreatedBy(), NotificationType.FACTURE_REJETEE, invoice,
                "Votre facture " + invoice.getNumero() + " a été rejetée.");
    }

    public void deleteForFacture(String factureId) {
        notificationRepository.deleteByFactureId(factureId);
    }

    private void create(String userId, NotificationType type, Invoice invoice, String message) {
        Notification n = new Notification();
        n.setUserId(userId);
        n.setType(type);
        n.setFactureId(invoice.getId());
        n.setMessage(message);
        n.setLu(false);
        n.setCreatedAt(Instant.now());
        notificationRepository.save(n);
    }
}
