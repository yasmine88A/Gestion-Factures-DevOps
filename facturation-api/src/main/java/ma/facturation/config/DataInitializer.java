package ma.facturation.config;

import ma.facturation.model.Article;
import ma.facturation.model.Category;
import ma.facturation.model.Devise;
import ma.facturation.model.Settings;
import ma.facturation.repository.ArticleRepository;
import ma.facturation.repository.CategoryRepository;
import ma.facturation.repository.SettingsRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class DataInitializer {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private final CategoryRepository categoryRepository;
    private final ArticleRepository articleRepository;
    private final SettingsRepository settingsRepository;

    public DataInitializer(
            CategoryRepository categoryRepository,
            ArticleRepository articleRepository,
            SettingsRepository settingsRepository) {
        this.categoryRepository = categoryRepository;
        this.articleRepository = articleRepository;
        this.settingsRepository = settingsRepository;
    }

    @Bean
    CommandLineRunner seedDatabase() {
        return args -> {
            if (categoryRepository.count() > 0) {
                log.info("Base déjà initialisée — seed ignoré.");
                return;
            }

            log.info("Initialisation des données de démo MongoDB...");

            Category informatique = categoryRepository.save(new Category("Informatique", 0.2));
            Category services = categoryRepository.save(new Category("Services", 0.1));
            Category formation = categoryRepository.save(new Category("Formation", 0.0));

            articleRepository.saveAll(List.of(
                    new Article("Ordinateur portable", 8500.0, informatique.getId()),
                    new Article("Maintenance annuelle", 1200.0, services.getId()),
                    new Article("Formation React", 3000.0, formation.getId()),
                    new Article("Licence logiciel", 450.0, informatique.getId()),
                    new Article("Audit sécurité", 5000.0, services.getId())
            ));

            Settings settings = new Settings();
            settings.setId(Settings.DEFAULT_ID);
            settings.setNomSociete("Ma Société");
            settings.setAdresse("123 Avenue des Affaires");
            settings.setCpVille("20000 Casablanca");
            settings.setTel("+212 5XX XX XX XX");
            settings.setEmail("contact@masociete.ma");
            settings.setSite("www.masociete.ma");
            settings.setRc("RC: 12345");
            settings.setIce("ICE: 12345678900001");
            settings.setRib("MA64 011 0000 0000 0000 0000 00");
            settings.setBanque("Banque Populaire");
            settings.setDelaiPaiementJours(30);
            settings.setDeviseDefaut(Devise.MAD);
            settingsRepository.save(settings);

            log.info("Seed terminé : {} catégories, {} articles.",
                    categoryRepository.count(), articleRepository.count());
        };
    }
}
