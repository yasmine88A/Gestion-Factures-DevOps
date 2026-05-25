package ma.facturation.config;

import com.google.auth.oauth2.GoogleCredentials;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.Resource;

import jakarta.annotation.PostConstruct;
import java.io.IOException;
import java.io.InputStream;

@Configuration
public class FirebaseConfig {

    private static final Logger log = LoggerFactory.getLogger(FirebaseConfig.class);

    @Value("${firebase.enabled:true}")
    private boolean enabled;

    @Value("${firebase.service-account:classpath:firebase-service-account.json}")
    private Resource serviceAccountResource;

    @PostConstruct
    public void initialize() throws IOException {
        if (!enabled) {
            log.warn("Firebase désactivé (firebase.enabled=false)");
            return;
        }
        if (!FirebaseApp.getApps().isEmpty()) {
            return;
        }
        if (!serviceAccountResource.exists()) {
            throw new IllegalStateException(
                    "Fichier Firebase introuvable : " + serviceAccountResource.getDescription()
                            + ". Téléchargez la clé depuis Firebase Console et placez-la dans "
                            + "src/main/resources/firebase-service-account.json "
                            + "(voir realisation-nouveau/A_FAIRE_MANUELLEMENT.md)");
        }
        try (InputStream stream = serviceAccountResource.getInputStream()) {
            FirebaseOptions options = FirebaseOptions.builder()
                    .setCredentials(GoogleCredentials.fromStream(stream))
                    .build();
            FirebaseApp.initializeApp(options);
            log.info("Firebase Admin SDK initialisé.");
        }
    }
}
