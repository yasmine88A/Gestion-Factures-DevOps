package ma.facturation.service;

import ma.facturation.dto.CreateUserRequest;
import ma.facturation.model.Role;
import ma.facturation.model.User;
import ma.facturation.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.util.Optional;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public Optional<User> findById(String uid) {
        return userRepository.findById(uid);
    }

    public User getByIdOrThrow(String uid) {
        return userRepository.findById(uid)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Profil utilisateur introuvable. Créez-le via POST /api/v1/users"));
    }

    public User createProfile(String uid, String email, CreateUserRequest request) {
        if (userRepository.existsById(uid)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Le profil existe déjà");
        }
        User user = new User(uid, email, request.getNom().trim(), Role.USER);
        return userRepository.save(user);
    }

    /**
     * Connexion : retrouve le profil ou le crée (migration utilisateurs Firebase existants).
     */
    public User findOrCreateFromToken(String uid, String email, String displayName) {
        return userRepository.findById(uid).orElseGet(() -> {
            String nom = displayName != null && !displayName.isBlank()
                    ? displayName
                    : email != null ? email.split("@")[0] : "Agent";
            User user = new User(uid, email, nom, Role.USER);
            user.setCreatedAt(Instant.now());
            return userRepository.save(user);
        });
    }
}
